export const JAVA_FILES = {
  "README.txt": `PROJET VOYAGE (Niveau L2)
=========================

STRUCTURE DU PROJET :
src/
 ├── com/voyage/
 │    ├── Main.java
 │    ├── model/
 │    │    ├── Voiture.java
 │    │    └── Segment.java
 │    ├── controller/
 │    │    └── VoyageController.java
 │    ├── view/
 │    │    └── VoyageFrame.java
 │    └── data/
 │         └── DatabaseService.java
 └── web/
      └── recap.jsp

INSTRUCTIONS :
1. Créez un projet Java dans Eclipse/NetBeans.
2. Créez les packages (com.voyage.model, etc.) et copiez les fichiers.
3. Lancez Main.java.

FONCTIONNALITÉS L2 :
- POO (Classes, Héritage, Encapsulation)
- Swing (JFrame, JPanel, Graphics)
- Fichiers (FileWriter pour JSON)
- JDBC (Structure pour MySQL/Oracle)`,

  "Main.java": `package com.voyage;

import com.voyage.view.VoyageFrame;
import javax.swing.SwingUtilities;

public class Main {
    public static void main(String[] args) {
        // Lancement de l'interface graphique dans l'EDT (Event Dispatch Thread)
        SwingUtilities.invokeLater(() -> {
            VoyageFrame frame = new VoyageFrame();
            frame.setVisible(true);
            frame.setLocationRelativeTo(null); // Centrer
        });
    }
}`,

  "model/Voiture.java": `package com.voyage.model;

public class Voiture {
    private String id;
    private String modele;
    private double largeur; // en mètres
    private int vitesseMax; // en km/h

    public Voiture(String id, String modele, double largeur, int vitesseMax) {
        this.id = id;
        this.modele = modele;
        this.largeur = largeur;
        this.vitesseMax = vitesseMax;
    }

    public String getModele() { return modele; }
    public double getLargeur() { return largeur; }
    public int getVitesseMax() { return vitesseMax; }
}`,

  "model/Segment.java": `package com.voyage.model;

public class Segment {
    private String nom;
    private double distance; // km
    private double largeurRoute; // mètres
    private boolean cassure; // Route abîmée
    
    public Segment(String nom, double dist, double larg, boolean cassure) {
        this.nom = nom;
        this.distance = dist;
        this.largeurRoute = larg;
        this.cassure = cassure;
    }

    public double getDistance() { return distance; }
    public double getLargeurRoute() { return largeurRoute; }
    public boolean estCasse() { return cassure; }
    public String getNom() { return nom; }
}`,

  "controller/VoyageController.java": `package com.voyage.controller;

import com.voyage.model.Voiture;
import com.voyage.model.Segment;
import com.voyage.data.DatabaseService;
import java.util.List;

public class VoyageController {
    
    public String calculerTrajet(Voiture voiture, List<Segment> route, double heureDepart) {
        StringBuilder sb = new StringBuilder();
        double temps = heureDepart;
        double kmTotal = 0;
        boolean pausePrise = false;

        sb.append("--- DÉPART À ").append(formatHeure(temps)).append(" ---\\n");

        for (Segment seg : route) {
            // 1. Test Largeur
            if (voiture.getLargeur() > seg.getLargeurRoute()) {
                return "STOP: Voiture trop large pour " + seg.getNom();
            }

            // 2. Calcul Vitesse (Gestion Cassure)
            double vitesse = voiture.getVitesseMax();
            if (seg.estCasse()) {
                vitesse = vitesse * 0.6; // Réduction vitesse
                sb.append("[ATTENTION] Route cassée sur ").append(seg.getNom()).append("\\n");
            }

            // 3. Temps de parcours
            double duree = seg.getDistance() / vitesse;
            double arriveeEstimee = temps + duree;

            // 4. Gestion Pause (10h-11h)
            // Si on croise 10h et qu'on n'a pas encore fait de pause
            if (!pausePrise && temps < 10.0 && arriveeEstimee > 10.0) {
                double tempsAvant10h = 10.0 - temps;
                sb.append("-> Arrivée à 10h00. Pause obligatoire de 1h.\\n");
                
                temps = 11.0; // On repart à 11h
                pausePrise = true;
                
                // Reste du trajet
                double distanceRestante = seg.getDistance() - (tempsAvant10h * vitesse);
                double tempsRestant = distanceRestante / vitesse;
                temps += tempsRestant;
            } else {
                temps += duree;
            }

            kmTotal += seg.getDistance();
            sb.append("Fin ").append(seg.getNom()).append(" à ").append(formatHeure(temps)).append("\\n");
        }

        sb.append("--- ARRIVÉE --- \\n");
        sb.append("Total: ").append(kmTotal).append(" km\\n");
        sb.append("Heure: ").append(formatHeure(temps));

        // Sauvegarde BDD
        DatabaseService.sauvegarderOracle(kmTotal, temps);
        DatabaseService.sauvegarderMySQL(voiture);

        return sb.toString();
    }

    private String formatHeure(double h) {
        int heures = (int) h;
        int minutes = (int) ((h - heures) * 60);
        return String.format("%02dh%02d", heures % 24, minutes);
    }
}`,

  "view/VoyageFrame.java": `package com.voyage.view;

import com.voyage.controller.VoyageController;
import com.voyage.model.Voiture;
import com.voyage.model.Segment;
import javax.swing.*;
import java.awt.*;
import java.util.ArrayList;
import java.util.List;

public class VoyageFrame extends JFrame {
    
    private JTextArea zoneTexte;
    private JPanel panneauDessin;
    private boolean modeDeviation = false;

    public VoyageFrame() {
        setTitle("Application Voyage (Java Swing)");
        setSize(800, 500);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLayout(new BorderLayout());

        // Boutons
        JPanel haut = new JPanel();
        JButton btnDirect = new JButton("Route Directe");
        JButton btnDevie = new JButton("Route Déviée");
        haut.add(btnDirect);
        haut.add(btnDevie);
        add(haut, BorderLayout.NORTH);

        // Zone de dessin
        panneauDessin = new JPanel() {
            @Override
            protected void paintComponent(Graphics g) {
                super.paintComponent(g);
                g.setColor(Color.WHITE);
                g.fillRect(0,0,getWidth(),getHeight());
                
                g.setColor(Color.BLACK);
                g.drawLine(50, 200, 700, 200); // Ligne de base
                g.drawString("A (Départ)", 50, 220);
                g.drawString("B (Arrivée)", 700, 220);

                if (modeDeviation) {
                    g.setColor(Color.RED);
                    g.drawString("OBSTACLE", 350, 190);
                    g.fillRect(350, 195, 20, 10); // Obstacle sur la route principale
                    
                    g.setColor(Color.BLUE);
                    g.drawLine(50, 200, 350, 100); // Vers C
                    g.drawLine(350, 100, 700, 200); // Vers B
                    g.drawString("C (Déviation)", 350, 90);
                }
                
                // Point de Pause (Symbolique)
                g.setColor(Color.ORANGE);
                g.fillOval(200, 230, 10, 10);
                g.drawString("Point Pause", 215, 240);
            }
        };
        add(panneauDessin, BorderLayout.CENTER);

        // Zone logs
        zoneTexte = new JTextArea(8, 50);
        add(new JScrollPane(zoneTexte), BorderLayout.SOUTH);

        // Actions
        btnDirect.addActionListener(e -> lancerSimu(false));
        btnDevie.addActionListener(e -> lancerSimu(true));
    }

    private void lancerSimu(boolean deviation) {
        this.modeDeviation = deviation;
        panneauDessin.repaint();

        Voiture v = new Voiture("1", "Clio", 1.8, 100);
        List<Segment> route = new ArrayList<>();
        
        if (!deviation) {
            route.add(new Segment("A->B", 100, 3.5, false));
        } else {
            route.add(new Segment("A->C", 40, 3.5, false));
            route.add(new Segment("C->B", 50, 3.0, true)); // Cassure ici
        }

        VoyageController ctrl = new VoyageController();
        String res = ctrl.calculerTrajet(v, route, 9.0);
        zoneTexte.setText(res);
    }
}`,

  "data/DatabaseService.java": `package com.voyage.data;

import com.voyage.model.Voiture;
import java.io.FileWriter;
import java.io.IOException;

public class DatabaseService {

    public static void sauvegarderMySQL(Voiture v) {
        System.out.println("[MySQL] Insertion voiture: " + v.getModele());
        // Code JDBC pour MySQL ici
        // Connection cn = DriverManager.getConnection("jdbc:mysql://...");
    }

    public static void sauvegarderOracle(double distance, double heureArr) {
        System.out.println("[Oracle] Insertion trajet: " + distance + "km");
        // Code JDBC pour Oracle ici
        
        // Sauvegarde JSON (Bonus)
        try (FileWriter fw = new FileWriter("donnees_voyage.json", true)) {
            fw.write("{ \\"distance\\": " + distance + ", \\"heure\\": " + heureArr + " }\\n");
        } catch (IOException e) {
            e.printStackTrace();
        }
    }
}`
};