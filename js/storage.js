/* ============================================
   LMS BTQR - Storage Module
   Manages all localStorage operations
   ============================================ */

const LMS = {
  // ---- Keys ----
  KEYS: {
    USER: 'lms_user',
    PROGRESS: 'lms_progress',
    SCORES: 'lms_scores',
    TASKS: 'lms_tasks',
    FORUM: 'lms_forum',
    ONLINE_TIME: 'lms_online_time',
    NOTIFICATIONS: 'lms_notifications',
    TIMER_START: 'lms_timer_start',
  },

  // ---- User Management ----
  getUser() {
    return JSON.parse(localStorage.getItem(this.KEYS.USER)) || null;
  },

  setUser(user) {
    localStorage.setItem(this.KEYS.USER, JSON.stringify(user));
  },

  logout() {
    this.saveOnlineTime();
    localStorage.removeItem(this.KEYS.USER);
    localStorage.removeItem(this.KEYS.TIMER_START);
  },

  isLoggedIn() {
    return this.getUser() !== null;
  },

  // ---- Default User ----
  getDefaultUser() {
    return {
      name: 'Muhammad Faqih Sofyan',
      shortName: 'Muhammad Faqih',
      initials: 'MF',
      accountNumber: 'BTQR-2026-0042',
      email: 'faqih.sofyan@email.com',
      phone: '+62 812-3456-7890',
      class: 'Mutawassith B (Menengah)',
      joinDate: '15 Januari 2026',
      role: 'Peserta Didik',
      batch: 'Angkatan 2026',
      photo: null, // base64 photo
    };
  },

  getDefaultAdmin() {
    return {
      name: 'Ustadz Admin Ridhallah',
      shortName: 'Admin BTQR',
      initials: 'AR',
      accountNumber: 'BTQR-ADMIN-001',
      email: 'admin@btqr.com',
      phone: '+62 812-0000-0000',
      role: 'Admin',
      joinDate: '01 Januari 2026',
    };
  },

  // ---- Progress Management ----
  getProgress() {
    const saved = localStorage.getItem(this.KEYS.PROGRESS);
    if (saved) return JSON.parse(saved);
    return this.getDefaultProgress();
  },

  saveProgress(progress) {
    localStorage.setItem(this.KEYS.PROGRESS, JSON.stringify(progress));
  },

  getDefaultProgress() {
    return {
      'nahwu': {
        courseId: 'nahwu',
        modules: {
          1: {
            pretest: 'done', // done | locked | ongoing
            material: 'done',
            resume: 'done',
            task: 'done',
            posttest: 'done',
          },
          2: {
            pretest: 'done',
            material: 'done',
            resume: 'done',
            task: 'done',
            posttest: 'done',
          },
          3: {
            pretest: 'done',
            material: 'ongoing',
            resume: 'locked',
            task: 'locked',
            posttest: 'locked',
          },
          4: { pretest: 'locked', material: 'locked', resume: 'locked', task: 'locked', posttest: 'locked' },
          5: { pretest: 'locked', material: 'locked', resume: 'locked', task: 'locked', posttest: 'locked' },
          6: { pretest: 'locked', material: 'locked', resume: 'locked', task: 'locked', posttest: 'locked' },
          7: { pretest: 'locked', material: 'locked', resume: 'locked', task: 'locked', posttest: 'locked' },
          8: { pretest: 'locked', material: 'locked', resume: 'locked', task: 'locked', posttest: 'locked' },
        }
      },
      'tryout': {
        courseId: 'tryout',
        modules: {
          1: {
            final: 'ongoing'
          }
        }
      }
    };
  },

  // Get status of specific activity
  getActivityStatus(courseId, moduleNum, activityType) {
    const progress = this.getProgress();
    if (!progress[courseId] || !progress[courseId].modules[moduleNum]) return 'locked';
    return progress[courseId].modules[moduleNum][activityType] || 'locked';
  },

  // Complete an activity and unlock next
  completeActivity(courseId, moduleNum, activityType) {
    const progress = this.getProgress();
    if (!progress[courseId]) return;
    
    progress[courseId].modules[moduleNum][activityType] = 'done';
    
    // Unlock next activity in sequence
    const sequence = ['pretest', 'material', 'resume', 'task', 'posttest'];
    const currentIndex = sequence.indexOf(activityType);
    
    if (currentIndex < sequence.length - 1) {
      const nextActivity = sequence[currentIndex + 1];
      if (progress[courseId].modules[moduleNum][nextActivity] === 'locked') {
        progress[courseId].modules[moduleNum][nextActivity] = 'ongoing';
      }
    } else if (activityType === 'posttest') {
      // Unlock next module's pretest
      const nextModule = moduleNum + 1;
      if (progress[courseId].modules[nextModule]) {
        progress[courseId].modules[nextModule].pretest = 'ongoing';
      }
    } else if (activityType === 'final') {
      // Tryout completed
      progress[courseId].modules[moduleNum][activityType] = 'done';
    }
    
    this.saveProgress(progress);
    return progress;
  },

  // Calculate overall progress for a course
  getCourseProgress(courseId) {
    const progress = this.getProgress();
    if (!progress[courseId]) return 0;
    
    const modules = progress[courseId].modules;
    let total = 0, done = 0;
    
    Object.values(modules).forEach(mod => {
      Object.values(mod).forEach(status => {
        total++;
        if (status === 'done') done++;
      });
    });
    
    return total > 0 ? Math.round((done / total) * 100) : 0;
  },

  // Count completed modules
  getCompletedModules(courseId) {
    const progress = this.getProgress();
    if (!progress[courseId]) return 0;
    
    let count = 0;
    const modules = progress[courseId].modules;
    Object.values(modules).forEach(mod => {
      const allDone = Object.values(mod).every(s => s === 'done');
      if (allDone) count++;
    });
    return count;
  },

  // ---- Score Management ----
  getScores() {
    const saved = localStorage.getItem(this.KEYS.SCORES);
    if (saved) return JSON.parse(saved);
    return this.getDefaultScores();
  },

  saveScores(scores) {
    localStorage.setItem(this.KEYS.SCORES, JSON.stringify(scores));
  },

  saveQuizScore(courseId, moduleNum, type, score) {
    const scores = this.getScores();
    if (!scores[courseId]) scores[courseId] = {};
    if (!scores[courseId][moduleNum]) scores[courseId][moduleNum] = {};
    scores[courseId][moduleNum][type] = score;
    this.saveScores(scores);
  },

  getQuizScore(courseId, moduleNum, type) {
    const scores = this.getScores();
    if (!scores[courseId] || !scores[courseId][moduleNum]) return null;
    return scores[courseId][moduleNum][type] || null;
  },

  getDefaultScores() {
    return {
      'nahwu': {
        1: { pretest: 78, posttest: 90, task: 85, resume: 80 },
        2: { pretest: 82, posttest: 85, task: 88, resume: 83 },
        3: { pretest: 75 },
      },
      'tryout': {
        1: { final: null }
      }
    };
  },

  // Calculate average score for a course
  getCourseAverage(courseId) {
    const scores = this.getScores();
    if (!scores[courseId]) return 0;
    
    let total = 0, count = 0;
    Object.values(scores[courseId]).forEach(mod => {
      Object.values(mod).forEach(score => {
        if (typeof score === 'number') {
          total += score;
          count++;
        }
      });
    });
    return count > 0 ? Math.round(total / count) : 0;
  },

  // ---- Task Management ----
  getTasks() {
    const saved = localStorage.getItem(this.KEYS.TASKS);
    if (saved) return JSON.parse(saved);
    return {};
  },

  saveTasks(tasks) {
    localStorage.setItem(this.KEYS.TASKS, JSON.stringify(tasks));
  },

  saveTask(courseId, moduleNum, type, data) {
    const tasks = this.getTasks();
    const key = `${courseId}_${moduleNum}_${type}`;
    tasks[key] = {
      ...data,
      submittedAt: new Date().toISOString(),
    };
    this.saveTasks(tasks);
  },

  getTask(courseId, moduleNum, type) {
    const tasks = this.getTasks();
    return tasks[`${courseId}_${moduleNum}_${type}`] || null;
  },

  // ---- Forum Management ----
  getForumPosts(courseId, moduleNum) {
    const forum = JSON.parse(localStorage.getItem(this.KEYS.FORUM)) || {};
    const key = `${courseId}_${moduleNum}`;
    return forum[key] || this.getDefaultForumPosts(courseId, moduleNum);
  },

  saveForumPost(courseId, moduleNum, post) {
    const forum = JSON.parse(localStorage.getItem(this.KEYS.FORUM)) || {};
    const key = `${courseId}_${moduleNum}`;
    if (!forum[key]) forum[key] = this.getDefaultForumPosts(courseId, moduleNum);
    forum[key].push(post);
    localStorage.setItem(this.KEYS.FORUM, JSON.stringify(forum));
  },

  saveForumReply(courseId, moduleNum, postIndex, reply) {
    const forum = JSON.parse(localStorage.getItem(this.KEYS.FORUM)) || {};
    const key = `${courseId}_${moduleNum}`;
    if (!forum[key]) forum[key] = this.getDefaultForumPosts(courseId, moduleNum);
    if (!forum[key][postIndex].replies) forum[key][postIndex].replies = [];
    forum[key][postIndex].replies.push(reply);
    localStorage.setItem(this.KEYS.FORUM, JSON.stringify(forum));
  },

  getDefaultForumPosts(courseId, moduleNum) {
    return [
      {
        id: 1,
        author: 'Ustadz Ahmad Fauzi',
        role: 'Dosen',
        initials: 'AF',
        content: `Assalamu\'alaikum, silakan diskusikan materi Modul ${moduleNum} di sini. Jangan ragu bertanya jika ada yang kurang dipahami.`,
        timestamp: '2026-04-08T08:00:00',
        replies: [
          {
            author: 'Siti Aisyah',
            role: 'Peserta Didik',
            initials: 'SA',
            content: 'Wa\'alaikumussalam Ustadz. Jazakallahu khairan atas materinya.',
            timestamp: '2026-04-08T09:30:00',
          }
        ]
      },
    ];
  },

  // ---- Online Time Tracking ----
  startTimer() {
    if (!localStorage.getItem(this.KEYS.TIMER_START)) {
      localStorage.setItem(this.KEYS.TIMER_START, Date.now().toString());
    }
  },

  getSessionDuration() {
    const start = localStorage.getItem(this.KEYS.TIMER_START);
    if (!start) return 0;
    return Math.floor((Date.now() - parseInt(start)) / 1000);
  },

  getTotalOnlineTime() {
    const saved = parseInt(localStorage.getItem(this.KEYS.ONLINE_TIME)) || 0;
    return saved + this.getSessionDuration();
  },

  saveOnlineTime() {
    const total = this.getTotalOnlineTime();
    localStorage.setItem(this.KEYS.ONLINE_TIME, total.toString());
    localStorage.setItem(this.KEYS.TIMER_START, Date.now().toString());
  },

  formatTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (h > 0) return `${h}j ${m}m ${s}d`;
    if (m > 0) return `${m}m ${s}d`;
    return `${s}d`;
  },

  formatTimeHM(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    return `${h} Jam ${m} Menit`;
  },

  // ---- Notifications ----
  getNotifications() {
    const saved = localStorage.getItem(this.KEYS.NOTIFICATIONS);
    if (saved) return JSON.parse(saved);
    return this.getDefaultNotifications();
  },

  addNotification(notif) {
    const notifs = this.getNotifications();
    notifs.unshift({ ...notif, id: Date.now(), read: false, timestamp: new Date().toISOString() });
    localStorage.setItem(this.KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  markNotificationRead(id) {
    const notifs = this.getNotifications();
    const n = notifs.find(n => n.id === id);
    if (n) n.read = true;
    localStorage.setItem(this.KEYS.NOTIFICATIONS, JSON.stringify(notifs));
  },

  getUnreadCount() {
    return this.getNotifications().filter(n => !n.read).length;
  },

  getDefaultNotifications() {
    return [
      { id: 1, title: 'Pre-Test Modul 4', message: 'Ujian Nahwu Modul 4 dijadwalkan tanggal 12 Apr', read: false, timestamp: '2026-04-10T08:00:00', icon: '📋' },
      { id: 2, title: 'Tugas Shorof', message: 'Deadline Tashrif Fi\'il Tsulatsi: 18 April', read: false, timestamp: '2026-04-09T10:00:00', icon: '📝' },
      { id: 3, title: 'Kelas Muhadatsah', message: 'Sesi 5 akan dimulai 14 April jam 13:00', read: true, timestamp: '2026-04-08T14:00:00', icon: '<i class="fas fa-calendar-alt"></i>' },
    ];
  },

  // ---- Admin Queries ----
  getStudentList() {
    // Simulated list for Demo purposes
    return [
      { id: 1, name: 'Muhammad Faqih Sofyan', class: 'Tahfidz A', progress: this.getCourseProgress('nahwu'), onlineTime: this.formatTimeHM(this.getTotalOnlineTime()), lastActive: 'Sekarang' },
      { id: 2, name: 'Ahmad Abdullah', class: 'Tahfidz B', progress: 45, onlineTime: '24 Jam 15 Menit', lastActive: '5 menit lalu' },
      { id: 3, name: 'Siti Fatimah', class: 'Tahfidz A', progress: 82, onlineTime: '48 Jam 30 Menit', lastActive: '1 jam lalu' },
      { id: 4, name: 'Zaid bin Sabit', class: 'Tahfidz C', progress: 12, onlineTime: '5 Jam 10 Menit', lastActive: 'Kemarin' },
      { id: 5, name: 'Aisyah Humairah', class: 'Tahfidz B', progress: 67, onlineTime: '32 Jam 0 Menit', lastActive: '2 jam lalu' }
    ];
  },

  getAdminStats() {
    const students = this.getStudentList();
    const totalProgress = students.reduce((sum, s) => sum + s.progress, 0);
    return {
      totalStudents: students.length,
      avgProgress: Math.round(totalProgress / students.length),
      activeNow: 2,
      pendingTasks: 12
    };
  },

  // ---- Reset All Data ----
  resetAll() {
    Object.values(this.KEYS).forEach(key => localStorage.removeItem(key));
  },

  // ---- Init: ensure defaults exist ----
  init() {
    if (!localStorage.getItem(this.KEYS.PROGRESS)) {
      this.saveProgress(this.getDefaultProgress());
    }
    if (!localStorage.getItem(this.KEYS.SCORES)) {
      this.saveScores(this.getDefaultScores());
    }
  }
};

// Auto-init when loaded
LMS.init();
