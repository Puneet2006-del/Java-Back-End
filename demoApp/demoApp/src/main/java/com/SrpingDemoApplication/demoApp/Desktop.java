package com.SrpingDemoApplication.demoApp;


import org.springframework.stereotype.Component;

@Component
public class Desktop implements Computer{

    public void compile(){
        System.out.println("Compiling the code on a Desktop...");
    }
}
