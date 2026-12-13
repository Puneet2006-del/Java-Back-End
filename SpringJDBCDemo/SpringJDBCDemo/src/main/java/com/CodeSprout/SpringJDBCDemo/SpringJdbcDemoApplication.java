package com.CodeSprout.SpringJDBCDemo;

import com.CodeSprout.SpringJDBCDemo.model.Developer;
import com.CodeSprout.SpringJDBCDemo.repo.DeveloperRepository;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.ApplicationContext;

@SpringBootApplication
public class SpringJdbcDemoApplication {

	public static void main(String[] args) {
		ApplicationContext context = SpringApplication.run(SpringJdbcDemoApplication.class, args);
		Developer developer1 = context.getBean(Developer.class);

		developer1.setId(104);
		developer1.setName("Puneet");
		developer1.setTech("Java");

		Developer developer2 = context.getBean(Developer.class);

		developer2.setId(105);
		developer2.setName("Harshit");
		developer2.setTech("Python");

		DeveloperRepository devRepo = context.getBean(DeveloperRepository.class);
		devRepo.save(developer1);
		devRepo.save(developer2);
		System.out.println(devRepo.findAll());
	}

}
