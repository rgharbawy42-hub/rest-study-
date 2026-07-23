let tasks = [];

function addTask() {
    const nameInput = document.getElementById('taskName');
    const priorityInput = document.getElementById('taskPriority');

    const name = nameInput.value.trim();
    const priority = parseInt(priorityInput.value);

    if (name === "") {
        alert("من فضلك اكتب اسم المهمة");
        return;
    }

    // إضافة المهمة للمصفوفة
    tasks.push({ name, priority });
    alert("تمت إضافة المهمة بنجاح");

    // تفريغ حقل النص
    nameInput.value = "";
}

function generatePlan() {
    const hoursInput = document.getElementById('availableHours').value;
    const displayArea = document.getElementById('displayPlan');

    if (hoursInput === "" || hoursInput <= 0) {
        alert("من فضلك حدد عدد الساعات المتاحة أولاً");
        return;
    }

    if (tasks.length === 0) {
        alert("القائمة فارغة، أضف بعض المهام أولاً");
        return;
    }

    // ترتيب المهام تنازلياً حسب الأهمية (من 5 إلى 1)
    const sortedTasks = [...tasks].sort((a, b) => b.priority - a.priority);

    let html = `<h3>الخطة المقترحة لـ (${hoursInput} ساعة):</h3>`;
    
    sortedTasks.forEach((task, index) => {
        html += `
            <div class="plan-item p${task.priority}">
                <div>
                    <strong>${index + 1}. ${task.name}</strong>
                </div>
                <div class="p-text">أولوية: ${task.priority}</div>
            </div>
        `;
    });

    displayArea.innerHTML = html;
}