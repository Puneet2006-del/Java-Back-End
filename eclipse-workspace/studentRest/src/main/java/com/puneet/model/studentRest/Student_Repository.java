package com.puneet.model.studentRest;

import com.puneet.model.studentRest.DataBase_Connection;
import com.puneet.model.studentRest.Student;
import java.sql.*;
import java.util.ArrayList;
import java.util.List;

public class Student_Repository {
	// GET ALL STUDENTS
	public List<Student> getAllStudents() {

		List<Student> students = new ArrayList<>();

		String sql = "SELECT * FROM students";

		try (Connection con = DataBase_Connection.getConnection();
				PreparedStatement ps = con.prepareStatement(sql);
				ResultSet rs = ps.executeQuery()) {

			while (rs.next()) {

				Student student = new Student(rs.getInt("id"), rs.getString("name"), rs.getString("email"),
						rs.getString("course"), rs.getInt("age"));

				students.add(student);
			}

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return students;
	}

	// GET STUDENT BY ID
	public Student getStudentById(int id) {

		String sql = "SELECT * FROM students WHERE id = ?";

		try (Connection con = DataBase_Connection.getConnection(); PreparedStatement ps = con.prepareStatement(sql)) {

			ps.setInt(1, id);

			try (ResultSet rs = ps.executeQuery()) {

				if (rs.next()) {

					return new Student(rs.getInt("id"), rs.getString("name"), rs.getString("email"),
							rs.getString("course"), rs.getInt("age"));
				}
			}

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return null;
	}

	// POST - ADD STUDENT
	public boolean addStudent(Student student) {

		String sql = "INSERT INTO students (name, email, course, age) " + "VALUES (?, ?, ?, ?)";

		try (Connection con = DataBase_Connection.getConnection(); PreparedStatement ps = con.prepareStatement(sql)) {

			ps.setString(1, student.getName());
			ps.setString(2, student.getEmail());
			ps.setString(3, student.getCourse());
			ps.setInt(4, student.getAge());

			return ps.executeUpdate() > 0;

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return false;
	}

	// PUT - UPDATE STUDENT
	public boolean updateStudent(int id, Student student) {

		String sql = "UPDATE students SET name = ?, email = ?, " + "course = ?, age = ? WHERE id = ?";

		try (Connection con = DataBase_Connection.getConnection(); PreparedStatement ps = con.prepareStatement(sql)) {

			ps.setString(1, student.getName());
			ps.setString(2, student.getEmail());
			ps.setString(3, student.getCourse());
			ps.setInt(4, student.getAge());
			ps.setInt(5, id);

			return ps.executeUpdate() > 0;

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return false;
	}

	// DELETE STUDENT
	public boolean deleteStudent(int id) {

		String sql = "DELETE FROM students WHERE id = ?";

		try (Connection con = DataBase_Connection.getConnection(); PreparedStatement ps = con.prepareStatement(sql)) {

			ps.setInt(1, id);

			return ps.executeUpdate() > 0;

		} catch (SQLException e) {
			e.printStackTrace();
		}

		return false;
	}

}
