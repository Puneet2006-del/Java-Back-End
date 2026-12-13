package com.CodeSprout.SpringJDBCDemo.repo;

import com.CodeSprout.SpringJDBCDemo.model.Developer;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;


@Repository
public class DeveloperRepository {

    private JdbcTemplate template;

    public JdbcTemplate getTemplate(){
        return template;
    }

    @Autowired
    public void setTemplate(JdbcTemplate template){
        this.template = template;
    }

    public void save(Developer developer){
        String sql = "insert into developer (id, name, tech) values (?,?,?)";
        int rows = template.update(sql, developer.getId(), developer.getName(), developer.getTech());
        System.out.println(rows + " row/s Affected");
    }

    public List<Developer> findAll(){

        String sql = "select * from developer";
        RowMapper<Developer> mapper = new RowMapper<Developer>() {
            @Override
            public Developer mapRow(ResultSet rs, int rowNum) throws SQLException {

                Developer d = new Developer();
                d.setId(rs.getInt(1));
                d.setName(rs.getString(2));
                d.setTech(rs.getString(3));
                return d;
            }
        };

        List<Developer> developers = template.query(sql, mapper);

        return developers;
    }
}
