
package com.puneet.model.studentRest;

import org.glassfish.grizzly.http.server.HttpServer;
import org.glassfish.jersey.grizzly2.httpserver.GrizzlyHttpServerFactory;
import org.glassfish.jersey.server.ResourceConfig;
import org.glassfish.jersey.jackson.JacksonFeature;

import java.net.URI;

public class Main {

    public static void main(String[] args) {

        String baseUri = "http://localhost:8080/api/";

        ResourceConfig config = new ResourceConfig()
                .register(Student_Resource.class)
                .register(JacksonFeature.class);

        HttpServer server =
                GrizzlyHttpServerFactory.createHttpServer(
                        URI.create(baseUri),
                        config
                );

        System.out.println("REST API Server Started!");
        System.out.println("URL: " + baseUri + "students");
    }
}
