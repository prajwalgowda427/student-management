package com.student.service;

import java.util.List;
import java.util.Locale;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.student.exception.StudentAlreadyExistsException;
import com.student.exception.StudentNotFoundException;
import com.student.model.Student;
import com.student.repository.StudentRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class StudentServiceImpl implements StudentService {
	private final StudentRepository studentRepository;

	@Override
	@Transactional
	public Student addStudent(Student student) {
		normalize(student);
		if (studentRepository.findByEmail(student.getEmail()).isPresent()) {
			throw new StudentAlreadyExistsException(student.getEmail() + " already exists!");
		}
		student.setId(null);
		return studentRepository.save(student);
	}

	@Override
	@Transactional(readOnly = true)
	public List<Student> getStudents() {
		return studentRepository.findAll();
	}

	@Override
	@Transactional
	public Student updateStudent(Student student, Long id) {
		Student existing = studentRepository.findById(id)
				.orElseThrow(() -> new StudentNotFoundException("Sorry, this student could not be found"));
		normalize(student);
		studentRepository.findByEmail(student.getEmail())
				.filter(other -> !other.getId().equals(id))
				.ifPresent(other -> {
					throw new StudentAlreadyExistsException(student.getEmail() + " already exists!");
				});
		existing.setFirstName(student.getFirstName());
		existing.setLastName(student.getLastName());
		existing.setEmail(student.getEmail());
		existing.setDepartment(student.getDepartment());
		return studentRepository.save(existing);
	}

	@Override
	@Transactional(readOnly = true)
	public Student getStudentById(Long id) {
		return studentRepository.findById(id)
				.orElseThrow(() -> new StudentNotFoundException("Sorry, no student found with the Id :" + id));
	}

	@Override
	@Transactional
	public void deleteStudent(Long id) {
		if (!studentRepository.existsById(id)) {
			throw new StudentNotFoundException("Sorry, student not found");
		}
		studentRepository.deleteById(id);
	}

	private void normalize(Student student) {
		student.setFirstName(trim(student.getFirstName()));
		student.setLastName(trim(student.getLastName()));
		String email = trim(student.getEmail());
		student.setEmail(email == null ? null : email.toLowerCase(Locale.ROOT));
		student.setDepartment(trim(student.getDepartment()));
	}

	private String trim(String value) {
		return value == null ? null : value.trim();
	}
}
