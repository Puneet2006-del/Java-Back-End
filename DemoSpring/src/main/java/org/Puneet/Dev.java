package org.Puneet;

import org.springframework.stereotype.Component;

@Component
public class Dev {

    private Computer computer;

    public Dev(){
        System.out.println("Dev Constructor");
    }

    public Computer getComputer() {
        return computer;
    }

    public void setComputer(Computer computer) {
        this.computer = computer;
    }

    public void build(){
        System.out.println("Building a Spring Project");
        computer.compile();
    }
}
