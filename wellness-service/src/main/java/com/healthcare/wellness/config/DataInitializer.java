package com.healthcare.wellness.config;

import com.healthcare.wellness.entity.WellnessProgram;
import com.healthcare.wellness.repository.WellnessProgramRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;
import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private WellnessProgramRepository programRepository;

    @Override
    public void run(String... args) throws Exception {
        if (programRepository.count() == 0) {
            WellnessProgram program1 = new WellnessProgram();
            program1.setName("Weight Loss Program");
            program1.setDescription("Comprehensive 12-week weight loss program with personalized diet and exercise plans");
            program1.setDuration(84);
            program1.setFee(new BigDecimal("299.99"));
            programRepository.save(program1);

            WellnessProgram program2 = new WellnessProgram();
            program2.setName("Stress Management Therapy");
            program2.setDescription("8-week stress management program with meditation and counseling sessions");
            program2.setDuration(56);
            program2.setFee(new BigDecimal("199.99"));
            programRepository.save(program2);

            WellnessProgram program3 = new WellnessProgram();
            program3.setName("Fitness Bootcamp");
            program3.setDescription("Intensive 4-week fitness bootcamp for all fitness levels");
            program3.setDuration(28);
            program3.setFee(new BigDecimal("149.99"));
            programRepository.save(program3);

            WellnessProgram program4 = new WellnessProgram();
            program4.setName("Nutrition Counseling");
            program4.setDescription("6-week personalized nutrition counseling and meal planning");
            program4.setDuration(42);
            program4.setFee(new BigDecimal("179.99"));
            programRepository.save(program4);
        }
    }
}