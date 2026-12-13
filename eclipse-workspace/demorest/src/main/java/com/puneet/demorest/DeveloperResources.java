
package com.puneet.demorest;

import java.util.List;

import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

@Path("/developers")
public class DeveloperResources {

    // Shared repository for all requests
    private static final DeveloperRepository repo =
            new DeveloperRepository();

    // Get all developers
    @GET
    @Produces(MediaType.APPLICATION_XML)
    public List<Developers> getdevelopers() {

        System.out.println("GET Developers is getting called");

        return repo.getDevelopers();
    }

    // Get developer using ID
    @GET
    @Path("/{id}")
    @Produces(MediaType.APPLICATION_XML)
    public Developers getDeveloper(@PathParam("id") int id) {

        System.out.println("GET Developer is getting called");

        return repo.getDeveloper(id);
    }

    // Create a new developer
    @POST
    @Consumes(MediaType.APPLICATION_XML)
    @Produces(MediaType.APPLICATION_XML)
    public Developers createDevelopers(Developers d1) {

        System.out.println("POST method is getting called");

        repo.create(d1);

        return d1;
    }
}
