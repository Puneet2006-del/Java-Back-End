
package com.puneet.demorest;

import jakarta.xml.bind.annotation.XmlRootElement;

@XmlRootElement
public class Developers {

    private String name;
    private int points;
    private int id;

    public Developers() {
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public int getPoints() {
        return points;
    }

    public void setPoints(int points) {
        this.points = points;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }
}
