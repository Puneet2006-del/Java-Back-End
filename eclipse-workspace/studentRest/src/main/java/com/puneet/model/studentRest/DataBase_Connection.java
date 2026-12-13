package com.puneet.model.studentRest;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.SQLException;

public class DataBase_Connection {

	private static final String URL = "jdbc:mysql://localhost:3306/student_api_db";
	private static final String USERNAME = "root";
	private static final String PASSWORD = "2006@Puneet";
	
	@SuppressWarnings("exports")
	public static Connection getConnection() throws SQLException {
		return DriverManager.getConnection(URL,USERNAME, PASSWORD); 
	}
}
