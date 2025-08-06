// Dashboard functionality
function showSection(id) {
  const sections = document.querySelectorAll(".section");
  sections.forEach(section => section.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  
  // Initialize chat if chat section is shown
  if (id === 'chat') {
    initializeChat();
  }
}

function logout() {
  alert("You have been logged out.");
  window.location.href = "index.html"; // change this to your login or homepage
}

// Current time display
function updateCurrentTime() {
  const now = new Date();
  const timeString = now.toLocaleString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });
  
  const timeElement = document.getElementById("currentTime");
  if (timeElement) {
    timeElement.textContent = timeString;
  }
}

// Enhanced counter animation for stats
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const current = +counter.innerText.replace(/[^\d]/g, '');
      const increment = Math.ceil(target / 100);

      if (current < target) {
        // Format the number with commas for large numbers
        const newValue = current + increment;
        if (target >= 1000000) {
          counter.innerText = (newValue / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
          counter.innerText = newValue.toLocaleString();
        } else {
          counter.innerText = newValue;
        }
        setTimeout(updateCount, 30);
      } else {
        // Final formatting
        if (target >= 1000000) {
          counter.innerText = (target / 1000000).toFixed(1) + 'M';
        } else if (target >= 1000) {
          counter.innerText = target.toLocaleString();
        } else {
          counter.innerText = target;
        }
      }
    };

    updateCount();
  });
}

// Counter animation for stats (legacy function for backward compatibility)
const counters = document.querySelectorAll('.stat-number');
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const current = +counter.innerText;
    const increment = Math.ceil(target / 100);

    if (current < target) {
      counter.innerText = current + increment;
      setTimeout(updateCount, 30);
    } else {
      counter.innerText = target;
    }
  };

  updateCount();
});

// User management
let users = [];
let editingIndex = null;

// Sample user data
const sampleUsers = [
  { name: "John Smith", email: "john@example.com", role: "Teacher" },
  { name: "Sarah Johnson", email: "sarah@example.com", role: "Student" },
  { name: "Mike Wilson", email: "mike@example.com", role: "Student" },
  { name: "Emma Davis", email: "emma@example.com", role: "Teacher" }
];

// Initialize users with sample data
users = [...sampleUsers];

// User form event listener will be set up in initializeDashboard()

function renderUserTable() {
  const tbody = document.getElementById("userTableBody");
  if (tbody) {
    tbody.innerHTML = "";

    users.forEach((user, index) => {
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.role}</td>
        <td>
          <button onclick="editUser(${index})">Edit</button>
          <button onclick="deleteUser(${index})">Delete</button>
        </td>
      `;
      tbody.appendChild(tr);
    });
  }
}

function renderRecentUsers() {
  const recentUsersList = document.getElementById("recentUsersList");
  if (recentUsersList) {
    recentUsersList.innerHTML = "";
    
    // Show last 5 users
    const recentUsers = users.slice(-5).reverse();
    
    recentUsers.forEach((user, index) => {
      const userIndex = users.length - 1 - index;
      const div = document.createElement("div");
      div.className = "recent-user-item";
      div.innerHTML = `
        <div class="recent-user-info">
          <div class="recent-user-name">${user.name}</div>
          <div class="recent-user-role">${user.role}</div>
        </div>
        <div class="recent-user-actions">
          <button class="user-action-btn edit-user-btn" onclick="editQuickUser(${userIndex})">Edit</button>
          <button class="user-action-btn delete-user-btn" onclick="deleteQuickUser(${userIndex})">Delete</button>
        </div>
      `;
      recentUsersList.appendChild(div);
    });
  }
}

function editUser(index) {
  const user = users[index];
  document.getElementById("name").value = user.name;
  document.getElementById("email").value = user.email;
  document.getElementById("role").value = user.role;
  editingIndex = index;
}

function deleteUser(index) {
  if (confirm("Are you sure you want to delete this user?")) {
    users.splice(index, 1);
    renderUserTable();
  }
}

// Course management
let courses = [];
let editingCourseIndex = null;

// Sample course data
const sampleCourses = [
  { 
    id: 1, 
    title: "Japanese Beginner Level", 
    language: "Japanese", 
    level: "Beginner",
    instructor: "Mr. Tanaka", 
    duration: "3 months", 
    price: 25000 
  },
  { 
    id: 2, 
    title: "Korean Intermediate", 
    language: "Korean", 
    level: "Intermediate",
    instructor: "Ms. Kim", 
    duration: "4 months", 
    price: 30000 
  },
  { 
    id: 3, 
    title: "English Advanced", 
    language: "English", 
    level: "Advanced",
    instructor: "Mr. Johnson", 
    duration: "6 months", 
    price: 45000 
  }
];

// Initialize courses with sample data
courses = [...sampleCourses];

// Course form event listener will be set up in initializeDashboard()

function generateCourseRowHTML(course) {
  return `
    <td>${course.title}</td>
    <td>${course.language}</td>
    <td><span class="course-level level-${course.level.toLowerCase()}">${course.level}</span></td>
    <td>${course.instructor}</td>
    <td>${course.duration}</td>
    <td class="course-price">Rs. ${course.price.toLocaleString()}</td>
    <td class="course-actions">
      <button class="course-action-btn view-course-btn" onclick="viewCourse(${course.id})">View</button>
      <button class="course-action-btn edit-course-btn" onclick="editCourse(${course.id})">Edit</button>
      <button class="course-action-btn delete-course-btn" onclick="deleteCourse(${course.id})">Delete</button>
    </td>
  `;
}

function renderCourseTable() {
  const tbody = document.querySelector("#courseTable tbody");
  if (tbody) {
    tbody.innerHTML = "";
    
    courses.forEach((course) => {
      const tr = document.createElement("tr");
      tr.innerHTML = generateCourseRowHTML(course);
      tbody.appendChild(tr);
    });
  }
}

function updateCourseStats() {
  const totalCourses = courses.length;
  const uniqueLanguages = new Set(courses.map(c => c.language)).size;
  const uniqueInstructors = new Set(courses.map(c => c.instructor)).size;
  const avgDuration = courses.length > 0 ? 
    courses.reduce((sum, c) => sum + parseInt(c.duration), 0) / courses.length : 0;
  
  // Update main course stats
  const totalCoursesElement = document.getElementById("totalCourses");
  const activeLanguagesElement = document.getElementById("activeLanguages");
  const totalInstructorsElement = document.getElementById("totalInstructors");
  const avgDurationElement = document.getElementById("avgDuration");
  
  if (totalCoursesElement) totalCoursesElement.textContent = totalCourses;
  if (activeLanguagesElement) activeLanguagesElement.textContent = uniqueLanguages;
  if (totalInstructorsElement) totalInstructorsElement.textContent = uniqueInstructors;
  if (avgDurationElement) avgDurationElement.textContent = avgDuration.toFixed(0) + " months";
  
  // Update preview course stats
  const previewTotalCoursesElement = document.getElementById("previewTotalCourses");
  const previewActiveLanguagesElement = document.getElementById("previewActiveLanguages");
  const previewTotalInstructorsElement = document.getElementById("previewTotalInstructors");
  
  if (previewTotalCoursesElement) previewTotalCoursesElement.textContent = totalCourses;
  if (previewActiveLanguagesElement) previewActiveLanguagesElement.textContent = uniqueLanguages;
  if (previewTotalInstructorsElement) previewTotalInstructorsElement.textContent = uniqueInstructors;
}

function viewCourse(courseId) {
  const course = courses.find(c => c.id === courseId);
  if (course) {
    const details = `
Course Details:
- Title: ${course.title}
- Language: ${course.language}
- Level: ${course.level}
- Instructor: ${course.instructor}
- Duration: ${course.duration}
- Price: Rs. ${course.price.toLocaleString()}
    `;
    alert(details);
  }
}

function editCourse(courseId) {
  const course = courses.find(c => c.id === courseId);
  if (course) {
    document.getElementById("title").value = course.title;
    document.getElementById("language").value = course.language;
    document.getElementById("level").value = course.level;
    document.getElementById("instructor").value = course.instructor;
    document.getElementById("duration").value = course.duration;
    document.getElementById("price").value = course.price;
    
    editingCourseIndex = courses.findIndex(c => c.id === courseId);
    
    // Scroll to form
    document.querySelector('.course-form-container').scrollIntoView({ behavior: 'smooth' });
  }
}

function deleteCourse(courseId) {
  const course = courses.find(c => c.id === courseId);
  if (course && confirm(`Are you sure you want to delete "${course.title}"?`)) {
    courses = courses.filter(c => c.id !== courseId);
    renderCourseTable();
    updateCourseStats();
  }
}

function clearCourseForm() {
  document.getElementById("courseForm").reset();
  editingCourseIndex = null;
}

function editCourse(button) {
  editingRow = button.parentElement.parentElement;
  const cells = editingRow.children;

  document.getElementById("title").value = cells[0].innerText;
  document.getElementById("language").value = cells[1].innerText;
  document.getElementById("instructor").value = cells[2].innerText;
  document.getElementById("duration").value = cells[3].innerText;
}

function deleteCourse(button) {
  const row = button.parentElement.parentElement;
  tableBody.removeChild(row);
}

// Notification management
const notifications = [
  { text: "New French course added by Admin", time: "Just now" },
  { text: "Teacher John updated the Japanese course", time: "15 minutes ago" },
  { text: "Student feedback received on Korean class", time: "1 hour ago" },
  { text: "Reminder: Staff meeting tomorrow at 10 AM", time: "Yesterday" }
];

const container = document.getElementById("notifications");
const emptyState = document.getElementById("emptyState");

function renderNotifications() {
  container.innerHTML = "";

  if (notifications.length === 0) {
    emptyState.style.display = "block";
    return;
  }

  emptyState.style.display = "none";

  notifications.forEach((n, index) => {
    const div = document.createElement("div");
    div.className = "notification";

    div.innerHTML = `
      <div class="text">
        <strong>${n.text}</strong><br>
        <span class="time">${n.time}</span>
      </div>
      <button class="delete" onclick="deleteNotification(${index})">Delete</button>
    `;
    container.appendChild(div);
  });
}

function deleteNotification(index) {
  notifications.splice(index, 1);
  renderNotifications();
}

// Enhanced Payment Management
let payments = [];
let editingPaymentIndex = null;
let filteredPayments = [];

// Sample payment data
const samplePayments = [
  {
    id: 1,
    date: "2024-01-15",
    studentName: "John Doe",
    studentEmail: "john@example.com",
    course: "Japanese",
    amount: 5000,
    method: "Cash",
    status: "completed",
    notes: "First month payment"
  },
  {
    id: 2,
    date: "2024-01-14",
    studentName: "Jane Smith",
    studentEmail: "jane@example.com",
    course: "Korean",
    amount: 7500,
    method: "Card",
    status: "completed",
    notes: "Full course payment"
  },
  {
    id: 3,
    date: "2024-01-13",
    studentName: "Mike Johnson",
    studentEmail: "mike@example.com",
    course: "English",
    amount: 3000,
    method: "Bank Transfer",
    status: "pending",
    notes: "Partial payment"
  }
];

// Initialize payments with sample data
payments = [...samplePayments];
filteredPayments = [...payments];

// Payment form event listener will be set up in initializeDashboard()

function renderPaymentTable() {
  const tbody = document.getElementById("paymentTableBody");
  tbody.innerHTML = "";

  filteredPayments.forEach((payment, index) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${formatDate(payment.date)}</td>
      <td>${payment.studentName}</td>
      <td>${payment.course}</td>
      <td>Rs. ${payment.amount.toLocaleString()}</td>
      <td>${payment.method}</td>
      <td><span class="payment-status status-${payment.status}">${payment.status}</span></td>
      <td class="payment-actions">
        <button class="view-btn" onclick="viewPayment(${index})">View</button>
        <button class="edit-btn" onclick="editPayment(${index})">Edit</button>
        <button class="delete-btn" onclick="deletePayment(${index})">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

function viewPayment(index) {
  const payment = filteredPayments[index];
  const details = `
Payment Details:
- ID: ${payment.id}
- Date: ${formatDate(payment.date)}
- Student: ${payment.studentName} (${payment.studentEmail})
- Course: ${payment.course}
- Amount: Rs. ${payment.amount.toLocaleString()}
- Method: ${payment.method}
- Status: ${payment.status}
- Notes: ${payment.notes}
  `;
  alert(details);
}

function editPayment(index) {
  const payment = filteredPayments[index];
  
  document.getElementById("studentName").value = payment.studentName;
  document.getElementById("studentEmail").value = payment.studentEmail;
  document.getElementById("course").value = payment.course;
  document.getElementById("amount").value = payment.amount;
  document.getElementById("method").value = payment.method;
  document.getElementById("paymentDate").value = payment.date;
  document.getElementById("notes").value = payment.notes;
  
  editingPaymentIndex = payments.findIndex(p => p.id === payment.id);
  
  // Scroll to payment form
  document.querySelector('.payment-container').scrollIntoView({ behavior: 'smooth' });
}

function deletePayment(index) {
  const payment = filteredPayments[index];
  if (confirm(`Are you sure you want to delete the payment for ${payment.studentName} (Rs. ${payment.amount})?`)) {
    const paymentIndex = payments.findIndex(p => p.id === payment.id);
    payments.splice(paymentIndex, 1);
    filterPayments();
    updatePaymentStats();
  }
}

// Payment filtering functionality
function filterPayments() {
  const statusFilter = document.getElementById("statusFilter").value;
  const methodFilter = document.getElementById("methodFilter").value;
  const courseFilter = document.getElementById("courseFilter").value;
  const dateFilter = document.getElementById("dateFilter").value;

  filteredPayments = payments.filter(payment => {
    const statusMatch = !statusFilter || payment.status === statusFilter;
    const methodMatch = !methodFilter || payment.method === methodFilter;
    const courseMatch = !courseFilter || payment.course === courseFilter;
    const dateMatch = !dateFilter || payment.date === dateFilter;

    return statusMatch && methodMatch && courseMatch && dateMatch;
  });

  renderPaymentTable();
}

function clearFilters() {
  document.getElementById("statusFilter").value = "";
  document.getElementById("methodFilter").value = "";
  document.getElementById("courseFilter").value = "";
  document.getElementById("dateFilter").value = "";
  
  filteredPayments = [...payments];
  renderPaymentTable();
}

// Payment statistics
function calculatePaymentStats() {
  const totalPayments = payments.length;
  const totalAmount = payments.reduce((sum, payment) => sum + payment.amount, 0);
  const completedPayments = payments.filter(p => p.status === 'completed').length;
  const pendingPayments = payments.filter(p => p.status === 'pending').length;
  
  return {
    totalPayments,
    totalAmount,
    completedPayments,
    pendingPayments
  };
}

function updatePaymentStats() {
  const stats = calculatePaymentStats();
  
  document.getElementById("totalPayments").textContent = stats.totalPayments;
  document.getElementById("totalAmount").textContent = `Rs. ${stats.totalAmount.toLocaleString()}`;
  document.getElementById("completedPayments").textContent = stats.completedPayments;
  document.getElementById("pendingPayments").textContent = stats.pendingPayments;
}

// Initialize everything
function initializeDashboard() {
  // Set up user form event listener
  const userForm = document.getElementById("userForm");
  if (userForm) {
    userForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const role = document.getElementById("role").value;

      if (editingIndex !== null) {
        // Update
        users[editingIndex] = { name, email, role };
        editingIndex = null;
      } else {
        // Create
        users.push({ name, email, role });
      }

      renderUserTable();
      renderRecentUsers();
      this.reset();
    });
  }

  // Set up quick user form event listener
  const quickUserForm = document.getElementById("quickUserForm");
  if (quickUserForm) {
    quickUserForm.addEventListener("submit", function(e) {
      e.preventDefault();
      const name = document.getElementById("quickName").value.trim();
      const email = document.getElementById("quickEmail").value.trim();
      const role = document.getElementById("quickRole").value;

      if (!name || !email || !role) {
        alert("Please fill all fields");
        return;
      }

      users.push({ name, email, role });
      renderUserTable();
      renderRecentUsers();
      this.reset();
      
      alert(`✅ User ${name} (${role}) added successfully!`);
    });
  }

  // Set up course form event listener
  const courseForm = document.getElementById("courseForm");
  if (courseForm) {
    courseForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const title = document.getElementById("title").value.trim();
      const language = document.getElementById("language").value;
      const level = document.getElementById("level").value;
      const instructor = document.getElementById("instructor").value.trim();
      const duration = document.getElementById("duration").value.trim();
      const price = parseFloat(document.getElementById("price").value);

      if (!title || !language || !level || !instructor || !duration || !price) {
        alert("Please fill all required fields");
        return;
      }

      const newCourse = {
        id: Date.now(),
        title,
        language,
        level,
        instructor,
        duration,
        price
      };

      if (editingCourseIndex !== null) {
        // Update existing course
        courses[editingCourseIndex] = newCourse;
        editingCourseIndex = null;
      } else {
        // Add new course
        courses.unshift(newCourse);
      }

      renderCourseTable();
      updateCourseStats();
      this.reset();
      
      alert(`✅ Course "${title}" ${editingCourseIndex !== null ? 'updated' : 'added'} successfully!`);
    });
  }

  // Set up payment form event listener
  const paymentForm = document.getElementById("paymentForm");
  if (paymentForm) {
    paymentForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const studentName = document.getElementById("studentName").value.trim();
      const studentEmail = document.getElementById("studentEmail").value.trim();
      const course = document.getElementById("course").value;
      const amount = parseFloat(document.getElementById("amount").value);
      const method = document.getElementById("method").value;
      const paymentDate = document.getElementById("paymentDate").value;
      const notes = document.getElementById("notes").value.trim();

      if (!studentName || !studentEmail || !course || !amount || !method || !paymentDate) {
        alert("Please fill all required fields correctly.");
        return;
      }

      const newPayment = {
        id: Date.now(),
        date: paymentDate,
        studentName,
        studentEmail,
        course,
        amount,
        method,
        status: "completed",
        notes: notes || "No notes"
      };

      if (editingPaymentIndex !== null) {
        // Update existing payment
        payments[editingPaymentIndex] = newPayment;
        editingPaymentIndex = null;
      } else {
        // Add new payment
        payments.unshift(newPayment);
      }

      // Update filtered payments
      filterPayments();
      updatePaymentStats();
      this.reset();
      
      // Set default date to today
      document.getElementById("paymentDate").value = new Date().toISOString().split('T')[0];
      
      alert(`✅ Payment of Rs. ${amount} for ${studentName} (${course}) via ${method} recorded successfully.`);
    });
  }

  // Set default date to today
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById("paymentDate");
  if (dateInput) {
    dateInput.value = today;
  }
  
  // Add Enter key listener for chat message input
  const messageInput = document.getElementById("messageInput");
  if (messageInput) {
    messageInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }
  
  // Initialize current time and update every second
  updateCurrentTime();
  setInterval(updateCurrentTime, 1000);
  
  // Animate counters with enhanced formatting
  setTimeout(animateCounters, 500);
  
  // Render initial data
  renderUserTable();
  renderRecentUsers();
  renderCourseTable();
  updateCourseStats();
  renderNotifications();
  renderPaymentTable();
  updatePaymentStats();
  
  // Display payment statistics
  const stats = calculatePaymentStats();
  console.log('Payment Statistics:', stats);
}

// Initialize notifications on page load
renderNotifications();

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeDashboard();
});

// Quick user management functions
function editQuickUser(index) {
  const user = users[index];
  document.getElementById("quickName").value = user.name;
  document.getElementById("quickEmail").value = user.email;
  document.getElementById("quickRole").value = user.role;
  editingIndex = index;
}

function deleteQuickUser(index) {
  const user = users[index];
  if (confirm(`Are you sure you want to delete ${user.name}?`)) {
    users.splice(index, 1);
    renderUserTable();
    renderRecentUsers();
  }
}

// Make functions globally available
window.showSection = showSection;
window.logout = logout;
window.editUser = editUser;
window.deleteUser = deleteUser;
window.editQuickUser = editQuickUser;
window.deleteQuickUser = deleteQuickUser;
window.editCourse = editCourse;
window.deleteCourse = deleteCourse;
window.viewCourse = viewCourse;
window.clearCourseForm = clearCourseForm;
window.deleteNotification = deleteNotification;
window.viewPayment = viewPayment;
window.editPayment = editPayment;
window.deletePayment = deletePayment;
window.filterPayments = filterPayments;
window.clearFilters = clearFilters;
window.updatePaymentStats = updatePaymentStats;

// Chat functionality
let conversations = [];
let currentChatId = null;
let currentFilter = 'all';

// Sample chat data
const sampleConversations = [
  {
    id: 1,
    participant: {
      name: "Aisha Silva",
      avatar: "👩‍🎓",
      role: "Student",
      course: "Japanese",
      status: "online"
    },
    lastMessage: "Thank you for the clarification on the grammar lesson!",
    lastMessageTime: "2:30 PM",
    unreadCount: 2,
    messages: [
      {
        id: 1,
        content: "Hello! I have a question about the Japanese grammar lesson from yesterday.",
        time: "2:15 PM",
        sender: "received"
      },
      {
        id: 2,
        content: "Of course! What would you like to know?",
        time: "2:18 PM",
        sender: "sent"
      },
      {
        id: 3,
        content: "I'm confused about the particle usage in the sentence structure.",
        time: "2:20 PM",
        sender: "received"
      },
      {
        id: 4,
        content: "Let me explain the particle system in detail...",
        time: "2:25 PM",
        sender: "sent"
      },
      {
        id: 5,
        content: "Thank you for the clarification on the grammar lesson!",
        time: "2:30 PM",
        sender: "received"
      }
    ]
  },
  {
    id: 2,
    participant: {
      name: "David Chen",
      avatar: "👨‍🏫",
      role: "Teacher",
      course: "Korean",
      status: "online"
    },
    lastMessage: "The new curriculum materials are ready for review.",
    lastMessageTime: "1:45 PM",
    unreadCount: 0,
    messages: [
      {
        id: 1,
        content: "Hi! I've prepared the new curriculum materials for the Korean course.",
        time: "1:30 PM",
        sender: "received"
      },
      {
        id: 2,
        content: "Great! Please share them with me for review.",
        time: "1:35 PM",
        sender: "sent"
      },
      {
        id: 3,
        content: "The new curriculum materials are ready for review.",
        time: "1:45 PM",
        sender: "received"
      }
    ]
  },
  {
    id: 3,
    participant: {
      name: "Maria Rodriguez",
      avatar: "👩‍🎓",
      role: "Student",
      course: "English",
      status: "offline"
    },
    lastMessage: "I'll submit my assignment by tomorrow.",
    lastMessageTime: "11:20 AM",
    unreadCount: 1,
    messages: [
      {
        id: 1,
        content: "Hello! When is the deadline for the writing assignment?",
        time: "11:00 AM",
        sender: "received"
      },
      {
        id: 2,
        content: "The deadline is this Friday. You have plenty of time!",
        time: "11:10 AM",
        sender: "sent"
      },
      {
        id: 3,
        content: "I'll submit my assignment by tomorrow.",
        time: "11:20 AM",
        sender: "received"
      }
    ]
  },
  {
    id: 4,
    participant: {
      name: "James Wilson",
      avatar: "👨‍🏫",
      role: "Teacher",
      course: "German",
      status: "online"
    },
    lastMessage: "The exam schedule has been updated.",
    lastMessageTime: "10:15 AM",
    unreadCount: 0,
    messages: [
      {
        id: 1,
        content: "I need to discuss the upcoming German exam schedule.",
        time: "10:00 AM",
        sender: "received"
      },
      {
        id: 2,
        content: "Sure! What would you like to discuss?",
        time: "10:05 AM",
        sender: "sent"
      },
      {
        id: 3,
        content: "The exam schedule has been updated.",
        time: "10:15 AM",
        sender: "received"
      }
    ]
  }
];

// Initialize conversations with sample data
conversations = [...sampleConversations];

// Render chat list
function renderChatList() {
  const chatList = document.getElementById('chatList');
  if (!chatList) return;

  const filteredConversations = filterConversations();
  
  chatList.innerHTML = filteredConversations.map(chat => `
    <div class="chat-item ${chat.id === currentChatId ? 'active' : ''}" onclick="selectChat(${chat.id})">
      <div class="chat-item-avatar">${chat.participant.avatar}</div>
      <div class="chat-item-info">
        <div class="chat-item-name">${chat.participant.name}</div>
        <div class="chat-item-last-message">${chat.lastMessage}</div>
        <div class="chat-item-time">${chat.lastMessageTime}</div>
      </div>
      ${chat.unreadCount > 0 ? `<div class="unread-badge">${chat.unreadCount}</div>` : ''}
    </div>
  `).join('');
}

// Filter conversations based on current filter
function filterConversations() {
  switch (currentFilter) {
    case 'students':
      return conversations.filter(chat => chat.participant.role === 'Student');
    case 'teachers':
      return conversations.filter(chat => chat.participant.role === 'Teacher');
    case 'unread':
      return conversations.filter(chat => chat.unreadCount > 0);
    default:
      return conversations;
  }
}

// Filter chats
function filterChats(filter) {
  currentFilter = filter;
  
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  event.target.classList.add('active');
  
  renderChatList();
}

// Select a chat conversation
function selectChat(chatId) {
  currentChatId = chatId;
  const chat = conversations.find(c => c.id === chatId);
  
  if (!chat) return;
  
  // Update chat list active state
  renderChatList();
  
  // Show chat messages
  document.getElementById('chatInfo').style.display = 'none';
  document.getElementById('chatMessages').style.display = 'flex';
  
  // Update participant info
  document.getElementById('participantAvatar').textContent = chat.participant.avatar;
  document.getElementById('participantName').textContent = chat.participant.name;
  document.getElementById('participantStatus').textContent = chat.participant.status;
  document.getElementById('participantStatus').className = `status-${chat.participant.status}`;
  
  // Update info panel
  document.getElementById('infoAvatar').textContent = chat.participant.avatar;
  document.getElementById('infoName').textContent = chat.participant.name;
  document.getElementById('infoRole').textContent = chat.participant.role;
  document.getElementById('infoCourse').textContent = `Course: ${chat.participant.course}`;
  document.getElementById('messageCount').textContent = chat.messages.length;
  document.getElementById('lastActive').textContent = chat.lastMessageTime;
  
  // Render messages
  renderMessages(chat.messages);
  
  // Mark as read
  chat.unreadCount = 0;
}

// Render messages in the chat
function renderMessages(messages) {
  const messagesContainer = document.getElementById('messagesContainer');
  if (!messagesContainer) return;
  
  messagesContainer.innerHTML = messages.map(message => `
    <div class="message ${message.sender}">
      <div class="message-content">
        <div>${message.content}</div>
        <div class="message-time">${message.time}</div>
      </div>
    </div>
  `).join('');
  
  // Scroll to bottom
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Send a message
function sendMessage() {
  const messageInput = document.getElementById('messageInput');
  const content = messageInput.value.trim();
  
  if (!content || !currentChatId) return;
  
  const chat = conversations.find(c => c.id === currentChatId);
  if (!chat) return;
  
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const newMessage = {
    id: chat.messages.length + 1,
    content: content,
    time: timeString,
    sender: 'sent'
  };
  
  // Add message to chat
  chat.messages.push(newMessage);
  chat.lastMessage = content;
  chat.lastMessageTime = timeString;
  
  // Render updated messages
  renderMessages(chat.messages);
  
  // Clear input
  messageInput.value = '';
  
  // Update chat list
  renderChatList();
  
  // Simulate reply after 2 seconds
  setTimeout(() => {
    simulateReply(chat);
  }, 2000);
}

// Simulate a reply from the participant
function simulateReply(chat) {
  const replies = [
    "Thank you for your message!",
    "I understand. Let me get back to you on that.",
    "That's a great question!",
    "I'll look into this for you.",
    "Perfect! I'll make the necessary arrangements.",
    "Thanks for letting me know.",
    "I appreciate your feedback.",
    "Let me check and get back to you shortly."
  ];
  
  const randomReply = replies[Math.floor(Math.random() * replies.length)];
  const now = new Date();
  const timeString = now.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const replyMessage = {
    id: chat.messages.length + 1,
    content: randomReply,
    time: timeString,
    sender: 'received'
  };
  
  chat.messages.push(replyMessage);
  chat.lastMessage = randomReply;
  chat.lastMessageTime = timeString;
  
  renderMessages(chat.messages);
  renderChatList();
}

// Start a new chat
function startNewChat() {
  const participantName = prompt("Enter participant name:");
  if (!participantName) return;
  
  const participantRole = prompt("Enter role (Student/Teacher):");
  if (!participantRole) return;
  
  const participantCourse = prompt("Enter course:");
  if (!participantCourse) return;
  
  const newChat = {
    id: conversations.length + 1,
    participant: {
      name: participantName,
      avatar: participantRole === 'Student' ? '👩‍🎓' : '👨‍🏫',
      role: participantRole,
      course: participantCourse,
      status: 'online'
    },
    lastMessage: "New conversation started",
    lastMessageTime: new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    }),
    unreadCount: 0,
    messages: []
  };
  
  conversations.unshift(newChat);
  renderChatList();
  selectChat(newChat.id);
}

// Toggle chat info panel
function toggleChatInfo() {
  const infoPanel = document.getElementById('chatInfoPanel');
  if (infoPanel.style.display === 'none') {
    infoPanel.style.display = 'flex';
  } else {
    infoPanel.style.display = 'none';
  }
}

// Clear current chat
function clearChat() {
  if (!currentChatId) return;
  
  if (confirm('Are you sure you want to clear this conversation?')) {
    const chat = conversations.find(c => c.id === currentChatId);
    if (chat) {
      chat.messages = [];
      chat.lastMessage = "Conversation cleared";
      chat.lastMessageTime = new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
      });
      chat.unreadCount = 0;
      
      renderMessages([]);
      renderChatList();
    }
  }
}

// Attach file (placeholder function)
function attachFile() {
  alert('File attachment feature coming soon!');
}

// Send emoji (placeholder function)
function sendEmoji() {
  const emojis = ['😊', '👍', '❤️', '🎉', '👏', '🔥', '💯', '✨'];
  const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
  
  const messageInput = document.getElementById('messageInput');
  messageInput.value += randomEmoji;
}

// Initialize chat when chat section is shown
function initializeChat() {
  renderChatList();
}

// Make chat functions globally available
window.filterChats = filterChats;
window.selectChat = selectChat;
window.sendMessage = sendMessage;
window.startNewChat = startNewChat;
window.toggleChatInfo = toggleChatInfo;
window.clearChat = clearChat;
window.attachFile = attachFile;
window.sendEmoji = sendEmoji;
window.initializeChat = initializeChat;

