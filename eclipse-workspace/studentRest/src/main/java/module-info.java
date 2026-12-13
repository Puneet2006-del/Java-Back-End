module com.puneet.model.studentRest.module {
    requires jakarta.ws.rs;

    requires org.glassfish.jersey.container.servlet;
    requires org.glassfish.jersey.inject.hk2;
	requires jersey.media.json.jackson;
	requires org.glassfish.grizzly.http.server;
	requires jersey.container.grizzly2.http;
	requires jersey.server;
	requires java.sql;

    exports com.puneet.model.studentRest;
}