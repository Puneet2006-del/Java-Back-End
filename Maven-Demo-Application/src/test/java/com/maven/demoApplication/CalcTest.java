package com.maven.demoApplication;

import org.example.Calc;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class CalcTest {

    @Test
    void testCalc()
    {
        Calc calc = new Calc();
        int actualResult = calc.divide(45,5);
        int expectedResult = 9;

        assertEquals(expectedResult, actualResult);
    }
}
