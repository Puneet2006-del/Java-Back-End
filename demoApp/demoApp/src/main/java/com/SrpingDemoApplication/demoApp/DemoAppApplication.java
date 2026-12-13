package com.SrpingDemoApplication.demoApp;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class DemoAppApplication {

	public static void main(String[] args){

		ApplicationContext context =  SpringApplication.run(DemoAppApplication.class, args);

		Developer dev = context.getBean(Developer.class);
		dev.working();
	}
}
