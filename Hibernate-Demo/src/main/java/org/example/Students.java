package org.example;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Students {

   @Id
   public int id;
   public String email;
   public String name;
   public String course;
   public int age;


    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    @Override
    public String toString() {
        return "Students{" +
                "id=" + id +
                ", email='" + email + '\'' +
                ", name='" + name + '\'' +
                ", course='" + course + '\'' +
                ", age=" + age +
                '}';
    }
}


//Configuration config = new Configuration();
//        config.addAnnotatedClass(org.example.Students.class);
//        config.configure("hibernate.cfg.xml");
//
//SessionFactory factory = config.buildSessionFactory();
//Session session = factory.openSession();
//
//Transaction transaction = session.beginTransaction();
//        session.persist(students);
//        transaction.commit();
//
//        session.close();
//        factory.close();