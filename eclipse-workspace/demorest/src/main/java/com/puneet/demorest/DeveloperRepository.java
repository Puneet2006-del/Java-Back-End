
package com.puneet.demorest;

import java.util.ArrayList;
import java.util.List;

public class DeveloperRepository {

    private final List<Developers> developers;

    public DeveloperRepository() {

        developers = new ArrayList<>();

        Developers d1 = new Developers();
        d1.setId(101);
        d1.setName("Puneet");
        d1.setPoints(10);

        Developers d2 = new Developers();
        d2.setId(102);
        d2.setName("Harsh");
        d2.setPoints(15);

        developers.add(d1);
        developers.add(d2);
    }

    public List<Developers> getDevelopers() {
        return developers;
    }

    public Developers getDeveloper(int id) {

        for (Developers d : developers) {
            if (d.getId() == id) {
                return d;
            }
        }

        return null;
    }

    public void create(Developers d1) {
        developers.add(d1);
    }
}
