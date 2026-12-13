
import java.sql.Connection;
import java.sql.SQLException;
import java.sql.DriverManager;
import java.sql.Statement;

public class SqlDatabaseConnection {
	
	static {
		try {
			Class.forName("com.mysql.cj.jdbc.Driver");
		}
		catch(ClassNotFoundException e) {
			e.printStackTrace();
		}
		System.out.println("Driver is registred!");
	}

    public static Connection getDbconnection() throws SQLException {
    	String URL = "jdbc:mysql://localhost:3306/Puneet_DB";
        String USER = "root";
        String Password = "2006@Puneet";
        
        return DriverManager.getConnection(URL,USER,Password);
        
    }   
        
        public static void closeResourses(Connection connect, Statement stmt) throws SQLException {
        	if(connect!= null) {
        		connect.close();
        	}if(stmt!= null) {
        		stmt.close();
        	}
        
        
    }
		
	
}
