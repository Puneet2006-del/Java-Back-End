package org.example;

import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;

import java.util.List;

public class Main {
    public static void main(String[] args) {
        Students students = new Students();
        students.setName("Ashutosh");
        students.setCourse("M.com");
        students.setAge(21);
        students.setEmail("ashuMC@gmail.com");
        students.setId(8);

        // Configuration

        Configuration configure = new Configuration()
                .addAnnotatedClass(org.example.Students.class)
                .configure("hibernate.cfg.xml");

        try(
            // Establish the SessionFactory
            SessionFactory factory = configure.buildSessionFactory();

            // Opening Session Using Session Factory
            Session session = factory.openSession()){

            // Transaction for data transaction
            Transaction transaction = session.beginTransaction();

            try{
                // Persisting (Inserting) the object into the database
//                session.persist(students);

                // Retrieving the data from the database

//                Students student = session.find(org.example.Students.class,8);
//                if(student != null){
//                    System.out.println(student);
//                }else{
//                    System.out.println("Student not found!");
//                }

//                session.close();


                // Retrieving the whole data
//                List<Students> students1 = session
//                        .createQuery("FROM Students", Students.class)
//                        .getResultList();
//                for (Students student: students1){
//                    System.out.println(student);
//                }

                // Updating the data

//                Students student = session.find(Students.class,4);
//
//                if (student != null){
//                    student.setAge(22);
//                }

                // Deleting the data

                Students student = session.find(Students.class,7);

                if (student != null){
                    session.remove(student);
                    System.out.println("Student Deleted Successfully !");
                }

                // Commit the Transaction
                transaction.commit();
                session.close();
            }
            catch (Exception e){
                transaction.rollback();
                throw e;
            }
        }

//        System.out.println("Name: " + student.getName());
//        System.out.println("Course: " + student.getCourse());
//        System.out.println("Age: " + student.getAge());
//        System.out.println("Email: " + student.getEmail());
    }
}