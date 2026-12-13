package org.example;

//TIP To <b>Run</b> code, press <shortcut actionId="Run"/> or
// click the <icon src="AllIcons.Actions.Execute"/> icon in the gutter.
public class Main {
    public static void main(String[] args) {

        Calculator cal1 = new Calculator();
        int cal1Ans = cal1.divide(8,2);

        if (cal1Ans == 5){
            System.out.println("Test is success!");
        }else{
            System.out.println("Test Failed!");
        }

        Calculator cal2 = new Calculator();
        int cal2Ans = cal2.multi(5,2);

        if (cal2Ans == 6){
            System.out.println("Test is success!");
        }else{
            System.out.println("Test Failed!");
        }

    }
}