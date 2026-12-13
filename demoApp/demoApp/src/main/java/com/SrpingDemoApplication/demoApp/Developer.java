package com.SrpingDemoApplication.demoApp;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.stereotype.Component;

@Component
public class Developer {

    @Autowired // Field Injection
    @Qualifier("laptop")
    private Computer com;

//    public Developer(Laptop laptop){
//        this.com = laptop;
//    }

    public void working(){
        com.compile();
        System.out.println("Working on a project...");
    }

}
