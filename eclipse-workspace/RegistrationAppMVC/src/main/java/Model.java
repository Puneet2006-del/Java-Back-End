import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.SQLException;

public class Model {
	
	private String uname;
	private String upassword;
	private String uemail;
	private String ucity;
	private Connection connection = null;
	private PreparedStatement pstmt = null;
	private int row;

	public String getUname() {
		return uname;
	}
	public void setUname(String uname) {
		this.uname = uname;
	}
	public String getUpassword() {
		return upassword;
	}
	public void setUpassword(String upassword) {
		this.upassword = upassword;
	}
	public String getUemail() {
		return uemail;
	}
	public void setUemail(String uemail) {
		this.uemail = uemail;
	}
	public String getUcity() {
		return ucity;
	}
	public void setUcity(String ucity) {
		this.ucity = ucity;
	}
	
	public int DatabaseConnection() {
		try {
			connection = SqlDatabaseConnection.getDbconnection();
			String sql = """
	                INSERT INTO personal_Info
	                    (username, password, email_address, city)
	                VALUES (?, ?, ?, ?)
	                """;
			pstmt = connection.prepareStatement(sql);
			
			pstmt.setString(1, uname);
			pstmt.setString(2, upassword);
			pstmt.setString(3, uemail);
			pstmt.setString(4, ucity);
			
			row = pstmt.executeUpdate();
			
			
		}catch(SQLException e) {
			e.printStackTrace();
		}finally {
			try {
				SqlDatabaseConnection.closeResourses(connection, pstmt);
			} catch (SQLException e) {
				e.printStackTrace();
			}
		}
		return row;
		
		
		
	}
	
	
}
