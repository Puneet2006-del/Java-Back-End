package com.Unison.simpleWebApp.Controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;


@RestController
public class HomeController {

    @RequestMapping("/")
    public String greet(){
        System.out.println("The controller is running.");
        return "Hey welcome to the home page of the website!";
    }

    @RequestMapping("/about")
    public String about(){
        return "Hii Puneet This Side, Nice to See you on this page!";
    }
}
