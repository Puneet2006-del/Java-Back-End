package org.example;

import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.assertEquals;

public class CalculatorTest {

    Calculator cal = new Calculator();

    @Test
    public void testDivide(){
        assertEquals(5, cal.divide(10,2));
    }

    @Test
    public void testMulti(){
        assertEquals(10,cal.multi(2,5));
    }
}
