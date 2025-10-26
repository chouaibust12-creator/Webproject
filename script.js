// كود JavaScript لاستمارة الطالب

// دالة التحقق من البيانات قبل الحفظ
function validateForm() {
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const studentClass = document.getElementById('class').value;
    
    if (!firstName || !lastName) {
        alert('⚠️ الرجاء إدخال الاسم واللقب');
        return false;
    }
    
    if (!studentClass) {
        alert('⚠️ الرجاء اختيار الفصيلة');
        return false;
    }
    
    return true;
}

// دالة حفظ البيانات في localStorage
function saveStudentData() {
    if (!validateForm()) {
        return;
    }
    
    const studentData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        studentId: document.getElementById('studentId').value,
        class: document.getElementById('class').value,
        birthDate: document.getElementById('birthDate').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        achievements: document.getElementById('achievements').value,
        skills: document.getElementById('skills').value,
        totalAbsences: document.getElementById('totalAbsences').value,
        notes: document.getElementById('notes').value
    };
    
    localStorage.setItem('studentData', JSON.stringify(studentData));
    alert('✅ تم حفظ البيانات بنجاح!');
}

// دالة تحميل البيانات المحفوظة
function loadStudentData() {
    const savedData = localStorage.getItem('studentData');
    if (savedData) {
        const data = JSON.parse(savedData);
        
        document.getElementById('firstName').value = data.firstName || '';
        document.getElementById('lastName').value = data.lastName || '';
        document.getElementById('studentId').value = data.studentId || '';
        document.getElementById('class').value = data.class || '';
        document.getElementById('birthDate').value = data.birthDate || '';
        document.getElementById('phone').value = data.phone || '';
        document.getElementById('email').value = data.email || '';
        document.getElementById('achievements').value = data.achievements || '';
        document.getElementById('skills').value = data.skills || '';
        document.getElementById('totalAbsences').value = data.totalAbsences || '0';
        document.getElementById('notes').value = data.notes || '';
    }
}

// دالة إضافة إنجاز جديد
function addAchievement() {
    const achievementText = prompt('أدخل الإنجاز الجديد:');
    if (achievementText && achievementText.trim() !== '') {
        const achievementsList = document.querySelector('.achievements-list');
        const newAchievement = document.createElement('li');
        newAchievement.textContent = achievementText;
        achievementsList.appendChild(newAchievement);
    }
}

// دالة إضافة غياب جديد
function addAbsence() {
    const date = document.getElementById('newAbsenceDate').value;
    const reason = document.getElementById('newAbsenceReason').value;
    
    if (!date || !reason) {
        alert('⚠️ الرجاء إدخال تاريخ وسبب الغياب');
        return;
    }
    
    const absencesContainer = document.querySelector('.form-group:has(.absence-item)');
    const newAbsence = document.createElement('div');
    newAbsence.className = 'absence-item';
    newAbsence.innerHTML = `
        <div class="absence-date">📅 ${date}</div>
        <div class="absence-reason">السبب: ${reason}</div>
    `;
    
    absencesContainer.insertBefore(newAbsence, absencesContainer.lastElementChild);
    
    // تحديث عدد الغيابات
    const totalAbsences = document.getElementById('totalAbsences');
    totalAbsences.value = parseInt(totalAbsences.value) + 1;
    
    // مسح الحقول
    document.getElementById('newAbsenceDate').value = '';
    document.getElementById('newAbsenceReason').value = '';
}

// دالة محاكاة رفع صورة
function simulateUpload() {
    alert('📁 سيتم رفع الصورة في النسخة النهائية');
    // في التطبيق الحقيقي، هنا كود رفع الملفات
}

// تهيئة الأحداث عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تحميل البيانات المحفوظة
    loadStudentData();
    
    // ربط الأزرار بالدوال
    const submitBtn = document.querySelector('.submit-btn');
    if (submitBtn) {
        submitBtn.addEventListener('click', saveStudentData);
    }
    
    const addAchievementBtn = document.querySelector('.add-achievement');
    if (addAchievementBtn) {
        addAchievementBtn.addEventListener('click', addAchievement);
    }
    
    const uploadBtn = document.querySelector('.upload-btn');
    if (uploadBtn) {
        uploadBtn.addEventListener('click', simulateUpload);
    }
    
    // إضافة زر إضافة غياب إذا كان موجوداً
    const addAbsenceBtn = document.querySelector('.add-achievement[style*="e74c3c"]');
    if (addAbsenceBtn) {
        addAbsenceBtn.addEventListener('click', addAbsence);
    }
    
    // رسالة ترحيب
    console.log('🎉 تم تحميل استمارة الطالب بنجاح!');
});