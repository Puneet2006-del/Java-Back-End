

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import java.io.IOException;


@WebServlet("/RegistrationApp")
public class RegistrationApp extends HttpServlet {
	private static final long serialVersionUID = 1L;

	protected void service(HttpServletRequest request, HttpServletResponse response) throws ServletException, IOException {
		
		String uname = request.getParameter("username");
		String upassword = request.getParameter("password");
		String uemail = request.getParameter("email");
		String ucity = request.getParameter("city");
		
		Model model = new Model();
		model.setUname(uname);
		model.setUpassword(upassword);
		model.setUemail(uemail);
		model.setUcity(ucity);
		
		int row = model.DatabaseConnection();
		
		HttpSession session = request.getSession();
		session.setAttribute("name", uname);
		
		if(row!=0) {
			response.sendRedirect("/RegistrationAppMVC/success.jsp");
		}else {
			response.sendRedirect("/RegistrationAppMVC/failure.jsp");
		}
	}

}
