let students = [
  { id: 1, name: "Nguyen Van An", age: 20, gpa: 8.5, status: "active" },
  { id: 2, name: "Tran Thi Bich", age: 17, gpa: 7.2, status: "active" },
  { id: 3, name: "Le Hoang Cuong", age: 22, gpa: 9.1, status: "inactive" },
  { id: 4, name: "Pham Thi Dung", age: 19, gpa: 6.8, status: "active" },
];


// ================= VALIDATE =================

const isValidName = (name) => name && name.trim() !== "";

const isValidAge = (age) => {
    age = +age;
    return Number.isInteger(age) && age > 0;
}

const isValidGpa = (gpa) => {
    gpa = +gpa;
    return !isNaN(gpa) && gpa >= 0 && gpa <= 10;
}

const isValidStatus = (status) => {
    return status === "active" || status === "inactive";
}


// ================= CREATE =================

const creatStudents = () => {

    let name = prompt("Nhap ten:");
    if (!isValidName(name)) {
        alert("Ten khong hop le!");
        return;
    }

    let age = prompt("Nhap tuoi:");
    if (!isValidAge(age)) {
        alert("Tuoi phai la so nguyen > 0!");
        return;
    }

    let gpa = prompt("Nhap diem GPA:");
    if (!isValidGpa(gpa)) {
        alert("GPA phai tu 0 -> 10!");
        return;
    }

    let status = prompt("active|inactive").toLowerCase();
    if (!isValidStatus(status)) {
        alert("Chi duoc active hoac inactive!");
        return;
    }

    let newStudents = {
        id : students.length ? Math.max(...students.map(s => s.id)) + 1 : 1,
        name : name.trim(),
        age : +age,
        gpa : +gpa,
        status : status,
    }

    students.push(newStudents);

    alert(`Students created successfully ! \nID: ${newStudents.id} | Name: ${newStudents.name} | Age: ${newStudents.age} | GPA: ${newStudents.gpa} | Status: ${newStudents.status}`);
}


// ================= READ =================

const readAllStudents = () => {
    let infoStudents = students.map((student) => `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}`) .join('\n');
    let totalStudents = students.length;
    let result = alert(`===== ALL STUDENTS ===== 
---------------------------------------------------------------------
${infoStudents}
---------------------------------------------------------------------
Total: ${totalStudents} student(s)`);
    return result;
}


// ================= FILTER =================

const filterScholarshipCandidates = () => {
    let infoFilterGPA = students.filter((student) => student.gpa > 8);

    let totalStudentsGPA = infoFilterGPA.length;

    infoFilterGPA = infoFilterGPA.map((student) => `ID: ${student.id} | Name: ${student.name} | Age: ${student.age} | GPA: ${student.gpa} | Status: ${student.status}`) .join('\n');
    
    let result = alert(`===== ALL STUDENTS ===== 
---------------------------------------------------------------------
${infoFilterGPA}
---------------------------------------------------------------------
Total: ${totalStudentsGPA} student(s)`);
    return result;
}


// ================= UPDATE =================

const updateStudentProfile = () => {

    let findIDtoUpdate = prompt("Nhap ID ma ban can cap nhat:");

    if (!Number.isInteger(+findIDtoUpdate)) {
        alert("ID phai la so!");
        return;
    }

    findIDtoUpdate = +findIDtoUpdate;

    let isTrueID = students.find(student => student.id === findIDtoUpdate);

    if (!isTrueID) {
        alert("Khong tim thay ma ID cua hoc sinh nay!");
        return;
    }

    alert(`Da tim thay ID: 
---------------------------------------------------------------------
ID: ${isTrueID.id} | Name: ${isTrueID.name} | Age: ${isTrueID.age} | GPA: ${isTrueID.gpa} | Status: ${isTrueID.status}
---------------------------------------------------------------------
Hay de trong neu ban muon giu nguyen thong tin!`)

    let newName = prompt(`Nhap ten moi (Ten hien tai: ${isTrueID.name}):`);
    let newGpa = prompt(`Nhap diem GPA moi (Diem GPA hien tai: ${isTrueID.gpa}):`);

    if (newGpa && !isValidGpa(newGpa)) {
        alert("GPA khong hop le!");
        return;
    }

    if (newName) isTrueID.name = newName.trim();
    if (newGpa) isTrueID.gpa = +newGpa;

    alert(
`Students Updated Successfully!
---------------------------------------------------------------------
ID: ${isTrueID.id} | Name: ${isTrueID.name} | Age: ${isTrueID.age} | GPA: ${isTrueID.gpa} | Status: ${isTrueID.status}`
    );
};


// ================= DELETE =================

const deleteStudentProfile = () => {

    let findIDtoDelete = prompt("Nhap ID ma ban can xoa:");

    if (!Number.isInteger(+findIDtoDelete)) {
        alert("ID phai la so!");
        return;
    }

    findIDtoDelete = +findIDtoDelete;

    let isTrueID = students.find(student => student.id === findIDtoDelete);

    if (!isTrueID) {
        alert("Khong tim thay ma ID cua hoc sinh nay!");
        return;
    }

    let confirm = prompt(`Da tim thay ID: 
---------------------------------------------------------------------
ID: ${isTrueID.id} | Name: ${isTrueID.name} | Age: ${isTrueID.age} | GPA: ${isTrueID.gpa} | Status: ${isTrueID.status}
---------------------------------------------------------------------
Hay xac nhan xoa thong tin hoc sinh nay bang cach go "yes"`);

    if (confirm.trim().toLowerCase() === "yes") {
        students = students.filter((student) => student.id !== findIDtoDelete);
        alert(`Ban da xoa thanh xong`);
    } else {
        alert(`Da huy xoa thong tin hoc sinh`)
    }
}


// ================= COMPLIANCE =================

const complianceVerification = () => {
    let atLeastUnder18 = students.some((student) => student.age < 18);
    let allActive = students.every((student) => student.status === "active");

    let result = "===== COMPLIANCE VERIFICATION =====\n";
    result += `\nCo it nhat mot hoc sinh duoi 18: ${atLeastUnder18 ? "YES" : "NO"}`;

    if (atLeastUnder18) {
        const under18 = students.filter((student) => student.age < 18);
        result += "\n   Thong tin tim duoc:";
        under18.forEach((student) => {
        result += `\n  (Name: ${student.name}) (Age: ${student.age})`;
        });
    }

    result += `\n\nTat ca cac hoc sinh deu dang "active": ${allActive ? "YES" : "NO"}`;

    if (!allActive) {
        const inactive = students.filter((student) => student.status !== "active");
        result += "\n   Thong tin tim duoc:";
        inactive.forEach((student) => {
        result += `\n  (Name: ${student.name}) (Status: ${student.status})`;
        });
    }

    alert(result);
}


// ================= STATS =================

function academicStats() {

    if (students.length === 0) {
        alert("No students in the list!");
        return;
    }

    const stats = students.reduce((acc, student) => {
        acc.totalGpa += student.gpa;

        if (student.gpa > acc.highest.gpa) {
            acc.highest = student;
        }

        if (student.gpa < acc.lowest.gpa) {
            acc.lowest = student;
        }
        return acc;
    }, {
        totalGpa: 0,
        highest: students[0],
        lowest: students[0]
    });

    let avgGpa = stats.totalGpa / students.length;

    alert(
`===== ACADEMIC STATISTICS =====
--------------------------------------------------
Total students : ${students.length}
Total GPA      : ${stats.totalGpa.toFixed(2)}
Average GPA    : ${avgGpa.toFixed(2)}

Highest GPA    : ${stats.highest.name} (${stats.highest.gpa})
Lowest GPA     : ${stats.lowest.name} (${stats.lowest.gpa})
--------------------------------------------------`
);
}


// ================= NORMALIZE =================

function dataNormalization() {
    const normalized = students.map(s => {
        return {
            id: s.id,
            name: s.name.toUpperCase(),
            age: s.age,
            gpa: s.gpa,
            status: s.status
        };
    });

    let result = normalized
        .map(s => 
            `ID: ${s.id} | Name: ${s.name} | Age: ${s.age} | GPA: ${s.gpa} | Status: ${s.status}`
        )
        .join("\n");

    alert(
`===== NORMALIZED DATA =====
--------------------------------------------------
${result}
--------------------------------------------------`
    );
}


// ================= MENU =================

let choice;

do {
 choice = prompt(`===== STUDENT MANAGEMENT SYSTEM =====
1. Create Student
2. Read All Students
3. Filter Scholarship Candidates (GPA > 8.0)
4. Update Student Profile
5. Delete Record
6. Compliance Verification
7. Academic Statistics
8. Data Normalization
0. Exit
======================================
Enter your choice:`);

    if (!Number.isInteger(+choice)) {
        alert("Vui long nhap so tu 0 -> 8");
        continue;
    }

    choice = +choice;

    switch (choice) {
        case 1: creatStudents(); break;
        case 2: readAllStudents(); break;
        case 3: filterScholarshipCandidates(); break;
        case 4: updateStudentProfile(); break;
        case 5: deleteStudentProfile(); break;
        case 6: complianceVerification(); break;
        case 7: academicStats(); break;
        case 8: dataNormalization(); break;
        case 0:
            alert("Xin chao va hen gap lai!")
            console.log("Chuong trinh da thoat!");
            break;
        default:
            alert("Vui long nhap dung chuc nang (0-8)")
            break;
    }
} while (choice !== 0);