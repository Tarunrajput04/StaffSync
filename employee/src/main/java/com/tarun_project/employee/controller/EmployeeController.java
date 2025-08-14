package com.tarun_project.employee.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.tarun_project.employee.entity.Employee;
import com.tarun_project.employee.service.EmployeeServices;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api")
@Slf4j
@CrossOrigin("*")
public class EmployeeController {

	private final EmployeeServices employeeServices;

	@PostMapping("/employee")
	public ResponseEntity<?> login(@RequestBody Employee employee) {
		log.info(employee.getName());
		try {
			employeeServices.postEmployee(employee);
			return new ResponseEntity<>(employee, HttpStatus.CREATED);
		} catch (Exception e) {
			return new ResponseEntity<>("Error while creating the employee", HttpStatus.NOT_FOUND);
		}
	}
	
	@GetMapping("/all-employee")
	public List<Employee> getAllEmployees(){
		return employeeServices.getAllEmployee();
	}
	
	@DeleteMapping("/employee/{id}")
	public ResponseEntity<?> deleteEmployee(@PathVariable Long id) {
		System.out.println(id);
		try {
			employeeServices.deleteEmployee(id);
			return new ResponseEntity<>("Employee wtih ID: "+id+" is deleted sucessfully",HttpStatus.OK);
		}catch (EntityNotFoundException e) {
			return new ResponseEntity<>(e.getMessage(),HttpStatus.NOT_FOUND);
		}
	}
	
	@GetMapping("/employee/{id}")
	public ResponseEntity<?> getEmployeeByID(@PathVariable Long id) {
		Employee employee= employeeServices.getEmployeeById(id);
		System.out.println(employee);
		if(employee==null) return ResponseEntity.notFound().build();
		return ResponseEntity.ok(employee);
		
	}
	
	@PatchMapping("/employee/{id}")
	public ResponseEntity<?> updateEmployee(@PathVariable Long id,@RequestBody Employee employee){
		Employee updatedEmployee = employeeServices.updateEmployee(id, employee);
		
		if(updatedEmployee==null) return new ResponseEntity<>(HttpStatus.BAD_REQUEST);
		return new ResponseEntity<>(updatedEmployee,HttpStatus.OK);
	}
}
