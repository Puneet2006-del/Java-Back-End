package com.puneet.model.studentRest;

import com.puneet.model.studentRest.Student;
import com.puneet.model.studentRest.Student_Repository;


import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/students")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)


public class Student_Resource {
	
	Student_Repository repository = new Student_Repository();

    // GET ALL STUDENTS
    @GET
    public Response getAllStudents() {

        return Response.ok(repository.getAllStudents()).build();
    }

    // GET STUDENT BY ID
    @GET
    @Path("/{id}")
    public Response getStudentById(@PathParam("id") int id) {

        Student student = repository.getStudentById(id);

        if (student == null) {
            return Response.status(Response.Status.NOT_FOUND)
                    .entity("Student not found")
                    .build();
        }

        return Response.ok(student).build();
    }

    // POST - CREATE STUDENT
    @POST
    public Response addStudent(Student student) {

        boolean success = repository.addStudent(student);

        if (success) {
            return Response.status(Response.Status.CREATED)
                    .entity("Student added successfully")
                    .build();
        }

        return Response.status(Response.Status.INTERNAL_SERVER_ERROR)
                .entity("Unable to add student")
                .build();
    }

    // PUT - UPDATE STUDENT
    @PUT
    @Path("/{id}")
    public Response updateStudent(@PathParam("id") int id, Student student) {

        boolean success = repository.updateStudent(id, student);

        if (success) {
            return Response.ok("Student updated successfully").build();
        }

        return Response.status(Response.Status.NOT_FOUND)
                .entity("Student not found or update failed")
                .build();
    }

    // DELETE STUDENT
    @DELETE
    @Path("/{id}")
    public Response deleteStudent(@PathParam("id") int id) {

        boolean success = repository.deleteStudent(id);

        if (success) {
            return Response.ok("Student deleted successfully").build();
        }

        return Response.status(Response.Status.NOT_FOUND)
                .entity("Student not found")
                .build();
    }
}






    
