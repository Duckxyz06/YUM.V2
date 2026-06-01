// ── APP STATE ──────────────────────────────────────────────────
const state = {
  currentPage: 'tong-quan',
  doanVien: [],
  doanVienPage: 1,
  doanVienSearch: '',
  modal: null,
  editItem: null,
};

// ── INIT ───────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  state.doanVien = [...APP_DATA.doanVien];
  renderSidebar();
  navigate('tong-quan');
  setupHeaderSearch();
});

// ── NAVIGATION ─────────────────────────────────────────────────
function navigate(page) {
  state.currentPage = page;
  // sidebar
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const active = document.querySelector(`.nav-item[data-page="${page}"]`);
  if (active) active.classList.add('active');
  // bottom nav
  document.querySelectorAll('.bottom-nav-item').forEach(el => el.classList.remove('active'));
  const bnActive = document.querySelector(`.bottom-nav-item[data-page="${page}"]`);
  if (bnActive) bnActive.classList.add('active');
  // pages
  document.querySelectorAll('.page').forEach(el => el.classList.remove('active'));
  const pageEl = document.getElementById('page-' + page);
  if (pageEl) pageEl.classList.add('active');
  else renderPage(page);
}

function renderPage(page) {
  const content = document.getElementById('dynamic-pages');
  let html = '';
  switch(page) {
    case 'tong-quan': html = renderTongQuan(); break;
    case 'ds-doan-vien': html = renderDanhSachDoanVien(); break;
    case 'tt-doan-vien': html = renderThongTinDoanVien(); break;
    case 'tk-cong-tac': html = renderThongKeCongTac(); break;
    case 'ban-chap-hanh': html = renderBanChapHanh(); break;
    case 'ket-nap': html = renderKetNap(); break;
    case 'chuyen-di-den': html = renderChuyenDiDen(); break;
    case 'van-ban': html = renderVanBan(); break;
    case 'quan-ly-to-chuc': html = renderQuanLyToChuc(); break;
    case 'quan-ly-tai-khoan': html = renderQuanLyTaiKhoan(); break;
    default: html = `<div class="empty-state"><div class="empty-icon">🔧</div><p>Trang đang phát triển</p></div>`;
  }
  const div = document.createElement('div');
  div.id = 'page-' + page;
  div.className = 'page active';
  div.innerHTML = html;
  content.appendChild(div);
  initPageEvents(page);
}

// ── SIDEBAR ─────────────────────────────────────────────────────
function renderSidebar() {
  const nav = document.getElementById('sidebar-nav');
  const groups = [
    { title:'Tổng quan', items:[
      { page:'tong-quan', icon:'🏠', label:'Tổng quan' },
    ]},
    { title:'Thông tin chung', items:[
      { page:'ds-doan-vien', icon:'👥', label:'Danh sách đoàn viên' },
      { page:'tt-doan-vien', icon:'👤', label:'Thông tin đoàn viên' },
      { page:'tk-cong-tac', icon:'📊', label:'Thống kê công tác' },
      { page:'ban-chap-hanh', icon:'🏛️', label:'Ban chấp hành' },
    ]},
    { title:'Nghiệp vụ', items:[
      { page:'ket-nap', icon:'➕', label:'Kết nạp', badge:3 },
      { page:'chuyen-di-den', icon:'🔄', label:'Chuyển đi / Đến', badge:5 },
      { page:'doan-vien-uu-tu', icon:'⭐', label:'Đoàn viên ưu tú' },
      { page:'ren-luyen', icon:'📋', label:'Chương trình rèn luyện' },
      { page:'khen-thuong', icon:'🏅', label:'Khen thưởng - Kỷ luật' },
      { page:'bao-cao-yum', icon:'📈', label:'Báo cáo YUM' },
    ]},
    { title:'Văn bản', items:[
      { page:'van-ban', icon:'📄', label:'Văn bản chỉ đạo' },
    ]},
    { title:'Tiện ích', items:[
      { page:'moi-hop', icon:'📅', label:'Mời họp' },
      { page:'diem-danh', icon:'✅', label:'Điểm danh sự kiện' },
    ]},
    { title:'Quản trị', items:[
      { page:'quan-ly-to-chuc', icon:'🏢', label:'Quản lý tổ chức' },
      { page:'quan-ly-tai-khoan', icon:'🔑', label:'Quản lý tài khoản' },
    ]},
  ];
  nav.innerHTML = groups.map(g => `
    <div class="nav-group">
      <div class="nav-group-title">${g.title}</div>
      ${g.items.map(i => `
        <a class="nav-item" data-page="${i.page}" onclick="navigate('${i.page}');return false;" href="#">
          <span class="nav-icon">${i.icon}</span>
          <span>${i.label}</span>
          ${i.badge ? `<span class="nav-badge">${i.badge}</span>` : ''}
        </a>
      `).join('')}
    </div>
  `).join('');
}

// ── PAGE: TỔNG QUAN ─────────────────────────────────────────────
function renderTongQuan() {
  const d = APP_DATA;
  const nam = state.doanVien.filter(x => x.gioiTinh === 'Nam').length;
  const nu = state.doanVien.filter(x => x.gioiTinh === 'Nữ').length;
  const total = state.doanVien.length;
  const recent = state.doanVien.slice(-5).reverse();
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">TỔNG QUAN <span>HỆ THỐNG</span></div>
      <div class="page-subtitle">Đoàn cơ sở khoa Ngoại ngữ - Trường ĐH Đồng Tháp</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-ghost btn-sm">📊 Thống kê</button>
      <button class="btn btn-primary btn-sm" onclick="showToast('Xuất Excel thành công!','success')">📥 Xuất Excel</button>
    </div>
  </div>

  <div class="stat-grid">
    <div class="stat-card c1"><div class="stat-icon">📄</div><div class="stat-value">${d.stats.pages}</div><div class="stat-label">Số trang hệ thống</div></div>
    <div class="stat-card c2"><div class="stat-icon">🗄️</div><div class="stat-value">${d.stats.tables}</div><div class="stat-label">Bảng dữ liệu</div></div>
    <div class="stat-card c3"><div class="stat-icon">👥</div><div class="stat-value">${total}</div><div class="stat-label">Đoàn viên</div></div>
    <div class="stat-card c4"><div class="stat-icon">⚡</div><div class="stat-value">${d.stats.buttons}</div><div class="stat-label">Nút hành động</div></div>
    <div class="stat-card c5"><div class="stat-icon">📝</div><div class="stat-value">${d.stats.fields}</div><div class="stat-label">Trường nhập liệu</div></div>
  </div>

  <div class="grid-3-1" style="margin-bottom:16px">
    <div class="card">
      <div class="card-header">
        <div class="card-title"><span class="dot"></span>Hoạt động gần đây</div>
        <span class="card-link" onclick="navigate('ds-doan-vien')">Xem tất cả →</span>
      </div>
      <div class="card-body">
        <div class="activity-list">
          ${d.hoatDongGanDay.map(a => `
            <div class="activity-item">
              <div class="activity-avatar">${a.avatar}</div>
              <div class="activity-text">
                <strong>${a.user}</strong>
                <span> ${a.action}</span>
              </div>
              <div class="activity-time">${a.time}</div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>

    <div style="display:flex;flex-direction:column;gap:16px">
      <div class="card">
        <div class="card-header">
          <div class="card-title">⚡ Thao tác nhanh</div>
        </div>
        <div class="card-body">
          <div class="quick-actions">
            <div class="qa-btn" onclick="navigate('ds-doan-vien')"><span class="qa-icon">🔍</span>Tìm kiếm</div>
            <div class="qa-btn" onclick="navigate('tk-cong-tac')"><span class="qa-icon">📊</span>Thống kê</div>
            <div class="qa-btn" onclick="openModal('them-doan-vien')"><span class="qa-icon">➕</span>Thêm mới</div>
            <div class="qa-btn" onclick="showToast('Xuất Excel thành công!','success')"><span class="qa-icon">📥</span>Xuất Excel</div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <div class="card-title">📈 Thống kê hệ thống</div>
        </div>
        <div class="card-body">
          <div style="display:flex;gap:12px;flex-wrap:wrap">
            <div style="text-align:center;flex:1">
              <div style="font-family:'Orbitron',sans-serif;font-size:20px;color:var(--accent-cyan);font-weight:900">${d.stats.tables}</div>
              <div style="font-size:10px;color:var(--text-muted)">Bảng dữ liệu</div>
            </div>
            <div style="text-align:center;flex:1">
              <div style="font-family:'Orbitron',sans-serif;font-size:20px;color:#a855f7;font-weight:900">${d.stats.rows}</div>
              <div style="font-size:10px;color:var(--text-muted)">Dòng dữ liệu</div>
            </div>
            <div style="text-align:center;flex:1">
              <div style="font-family:'Orbitron',sans-serif;font-size:20px;color:var(--accent-green);font-weight:900">${d.stats.buttons}</div>
              <div style="font-size:10px;color:var(--text-muted)">Nút hành động</div>
            </div>
            <div style="text-align:center;flex:1">
              <div style="font-family:'Orbitron',sans-serif;font-size:20px;color:var(--accent-gold);font-weight:900">${d.stats.fields}</div>
              <div style="font-size:10px;color:var(--text-muted)">Trường nhập</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-header">
        <div class="card-title">👥 Đoàn viên mới nhất</div>
        <span class="card-link" onclick="navigate('ds-doan-vien')">Xem tất cả</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Họ và tên</th><th>Ngày vào đoàn</th><th>Tổ chức</th><th>Trạng thái</th></tr></thead>
          <tbody>
            ${recent.map(m => `
              <tr>
                <td><div style="display:flex;align-items:center;gap:8px">
                  <div class="avatar-ring" style="width:28px;height:28px;font-size:10px">${initials(m.hoTen)}</div>
                  ${m.hoTen}
                </div></td>
                <td>${m.ngayVaoDoan}</td>
                <td style="font-size:11px;color:var(--text-secondary)">${m.toChuc}</td>
                <td><span class="badge-status ${m.trangThai==='Hoạt động'?'active':'pending'}">${m.trangThai}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-header">
        <div class="card-title">📄 Văn bản gần đây</div>
        <span class="card-link" onclick="navigate('van-ban')">Xem tất cả</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Tên văn bản</th><th>Ngày BH</th><th>Trạng thái</th></tr></thead>
          <tbody>
            ${d.vanBan.slice(0,5).map(v => `
              <tr>
                <td style="max-width:200px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px" title="${v.ten}">${v.ten}</td>
                <td style="white-space:nowrap;font-size:11px">${v.ngayBanHanh}</td>
                <td><span class="badge-status done">Đã BH</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  </div>
  `;
}

// ── PAGE: DANH SÁCH ĐOÀN VIÊN ───────────────────────────────────
function renderDanhSachDoanVien() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">DANH SÁCH <span>ĐOÀN VIÊN</span></div>
      <div class="page-subtitle">Quản lý toàn bộ đoàn viên trong hệ thống</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-ghost btn-sm" onclick="showToast('Xuất Excel thành công!','success')">📥 Xuất Excel</button>
      <button class="btn btn-primary btn-sm" onclick="openModal('them-doan-vien')">➕ Thêm mới</button>
    </div>
  </div>

  <div class="card">
    <div class="card-header">
      <div class="card-title">👥 Danh sách <span style="color:var(--text-muted);font-weight:400;font-size:11px" id="dv-count"></span></div>
      <div style="display:flex;gap:8px;align-items:center">
        <select class="form-control" style="width:auto;padding:5px 10px;font-size:11px" id="filter-chucvu" onchange="filterDoanVien()">
          <option value="">-- Chức vụ --</option>
          <option>Đoàn viên</option><option>Ủy viên BCH</option><option>Phó Bí thư</option><option>Bí thư Đoàn cơ sở</option><option>Ủy viên Ban Thường vụ</option>
        </select>
        <select class="form-control" style="width:auto;padding:5px 10px;font-size:11px" id="filter-tochuc" onchange="filterDoanVien()">
          <option value="">-- Tổ chức --</option>
          ${APP_DATA.toChuc.map(t => `<option>${t}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="card-body" style="padding-top:12px">
      <div class="toolbar">
        <div class="toolbar-search">
          <span>🔍</span>
          <input type="text" placeholder="Tìm kiếm đoàn viên..." id="search-dv" oninput="searchDoanVien(this.value)">
        </div>
        <button class="btn btn-ghost btn-sm" onclick="filterDoanVien()">🔄 Làm mới</button>
      </div>
      <div class="table-wrap" id="dv-table-wrap"></div>
      <div class="pagination" id="dv-pagination"></div>
    </div>
  </div>
  `;
}

function initDanhSachEvents() {
  renderDVTable();
}

function renderDVTable() {
  const search = (document.getElementById('search-dv')?.value || '').toLowerCase();
  const chucvu = document.getElementById('filter-chucvu')?.value || '';
  const tochuc = document.getElementById('filter-tochuc')?.value || '';

  let data = state.doanVien.filter(m => {
    const matchSearch = !search || m.hoTen.toLowerCase().includes(search);
    const matchCV = !chucvu || m.chucVu === chucvu;
    const matchTC = !tochuc || m.toChuc === tochuc;
    return matchSearch && matchCV && matchTC;
  });

  const perPage = 15;
  const totalPages = Math.ceil(data.length / perPage);
  state.doanVienPage = Math.min(state.doanVienPage, Math.max(1, totalPages));
  const start = (state.doanVienPage - 1) * perPage;
  const pageData = data.slice(start, start + perPage);

  const wrap = document.getElementById('dv-table-wrap');
  if (!wrap) return;

  const countEl = document.getElementById('dv-count');
  if (countEl) countEl.textContent = `(${data.length} đoàn viên)`;

  wrap.innerHTML = `
    <table class="data-table">
      <thead><tr>
        <th>STT</th><th>Họ và tên</th><th>Ngày sinh</th>
        <th>Ngày vào đoàn</th><th>Chức vụ</th><th>Tổ chức</th>
        <th>Giới tính</th><th>Trạng thái</th><th>Thao tác</th>
      </tr></thead>
      <tbody>
        ${pageData.length === 0 ? `<tr><td colspan="9"><div class="empty-state"><div class="empty-icon">👤</div><p>Không tìm thấy đoàn viên</p></div></td></tr>` :
          pageData.map((m, i) => `
          <tr>
            <td style="color:var(--text-muted)">${start+i+1}</td>
            <td><div style="display:flex;align-items:center;gap:8px">
              <div class="avatar-ring" style="width:30px;height:30px;font-size:10px;flex-shrink:0">${initials(m.hoTen)}</div>
              <span style="font-weight:600">${m.hoTen}</span>
            </div></td>
            <td style="color:var(--text-secondary)">${m.ngaySinh}</td>
            <td style="color:var(--text-secondary)">${m.ngayVaoDoan}</td>
            <td><span class="tag ${m.chucVu==='Đoàn viên'?'tag-blue':'tag-violet'}">${m.chucVu}</span></td>
            <td style="font-size:11px;color:var(--text-secondary);max-width:140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.toChuc}</td>
            <td style="text-align:center">${m.gioiTinh==='Nam'?'👦':'👧'}</td>
            <td><span class="badge-status ${m.trangThai==='Hoạt động'?'active':'pending'}">${m.trangThai}</span></td>
            <td>
              <div style="display:flex;gap:4px">
                <button class="btn btn-ghost btn-sm btn-icon" onclick="editDoanVien(${m.stt})" title="Sửa">✏️</button>
                <button class="btn btn-danger btn-sm btn-icon" onclick="deleteDoanVien(${m.stt})" title="Xóa">🗑️</button>
              </div>
            </td>
          </tr>`
        ).join('')}
      </tbody>
    </table>
  `;

  const pag = document.getElementById('dv-pagination');
  if (pag) {
    pag.innerHTML = `
      <div class="page-info">Hiển thị ${start+1}–${Math.min(start+perPage,data.length)} / ${data.length} đoàn viên</div>
      <div class="page-btns">
        <div class="page-btn" onclick="dvGoPage(${state.doanVienPage-1})">‹</div>
        ${Array.from({length:totalPages},(_, i)=>`<div class="page-btn ${i+1===state.doanVienPage?'active':''}" onclick="dvGoPage(${i+1})">${i+1}</div>`).slice(Math.max(0,state.doanVienPage-3),state.doanVienPage+2).join('')}
        <div class="page-btn" onclick="dvGoPage(${state.doanVienPage+1})">›</div>
      </div>
    `;
  }
}

function dvGoPage(p) {
  const total = Math.ceil(state.doanVien.length / 15);
  state.doanVienPage = Math.max(1, Math.min(p, total));
  renderDVTable();
}

function searchDoanVien(val) {
  state.doanVienPage = 1;
  renderDVTable();
}

function filterDoanVien() {
  state.doanVienPage = 1;
  renderDVTable();
}

// ── PAGE: THÔNG TIN ĐOÀN VIÊN ──────────────────────────────────
function renderThongTinDoanVien() {
  const m = state.doanVien[0];
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">THÔNG TIN <span>ĐOÀN VIÊN</span></div>
      <div class="page-subtitle">Xem và cập nhật hồ sơ đoàn viên</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-primary btn-sm" onclick="openModal('them-doan-vien')">➕ Thêm mới</button>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title">🔍 Tìm kiếm đoàn viên</div></div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Tìm theo tên</label>
          <input type="text" class="form-control" placeholder="Nhập họ tên..." oninput="searchProfileDV(this.value)" id="profile-search">
        </div>
        <div id="profile-results" style="max-height:320px;overflow-y:auto">
          ${state.doanVien.slice(0,10).map(dv => `
            <div class="activity-item" style="padding:8px;border-radius:8px;cursor:pointer;margin-bottom:4px;border:1px solid var(--border-subtle)" onclick="showDVProfile(${dv.stt})">
              <div class="avatar-ring" style="width:32px;height:32px;font-size:11px">${initials(dv.hoTen)}</div>
              <div style="flex:1">
                <div style="font-size:12px;font-weight:600">${dv.hoTen}</div>
                <div style="font-size:11px;color:var(--text-muted)">${dv.toChuc}</div>
              </div>
              <span class="badge-status ${dv.trangThai==='Hoạt động'?'active':'pending'}">${dv.trangThai}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
    <div class="card" id="dv-profile-card">
      <div class="card-header"><div class="card-title">👤 Hồ sơ đoàn viên</div></div>
      <div class="card-body">
        <div style="text-align:center;padding:24px">
          <div class="avatar-ring" style="width:64px;height:64px;font-size:22px;margin:0 auto 12px">${initials(m.hoTen)}</div>
          <div style="font-size:16px;font-weight:700;margin-bottom:4px">${m.hoTen}</div>
          <div style="color:var(--accent-cyan);font-size:12px;margin-bottom:12px">${m.chucVu}</div>
          <span class="badge-status active">Hoạt động</span>
        </div>
        <div class="divider"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${[['Ngày sinh',m.ngaySinh],['Ngày vào đoàn',m.ngayVaoDoan],['Giới tính',m.gioiTinh],['Tổ chức',m.toChuc]].map(([k,v])=>`
            <div>
              <div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.5px;margin-bottom:2px">${k}</div>
              <div style="font-size:12px;font-weight:600">${v}</div>
            </div>
          `).join('')}
        </div>
        <div class="divider"></div>
        <div style="display:flex;gap:8px">
          <button class="btn btn-primary w-full" onclick="openModal('them-doan-vien')">✏️ Cập nhật</button>
          <button class="btn btn-ghost" onclick="showToast('Đổi avatar thành công!','success')">🖼️ Avatar</button>
        </div>
      </div>
    </div>
  </div>
  `;
}

// ── PAGE: THỐNG KÊ CÔNG TÁC ────────────────────────────────────
function renderThongKeCongTac() {
  const total = state.doanVien.length;
  const nam = state.doanVien.filter(x=>x.gioiTinh==='Nam').length;
  const nu = total - nam;
  const hoatDong = state.doanVien.filter(x=>x.trangThai==='Hoạt động').length;
  const choduyet = total - hoatDong;

  const byOrg = {};
  state.doanVien.forEach(dv => {
    byOrg[dv.toChuc] = (byOrg[dv.toChuc]||0)+1;
  });

  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">THỐNG KÊ <span>CÔNG TÁC</span></div>
      <div class="page-subtitle">Báo cáo tổng hợp công tác Đoàn</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-ghost btn-sm">📅 Chọn kỳ</button>
      <button class="btn btn-primary btn-sm" onclick="showToast('Xuất Excel thành công!','success')">📥 Xuất Excel</button>
    </div>
  </div>

  <div class="stat-grid" style="grid-template-columns:repeat(4,1fr)">
    <div class="stat-card c3"><div class="stat-icon">👥</div><div class="stat-value">${total}</div><div class="stat-label">Tổng đoàn viên</div></div>
    <div class="stat-card c1"><div class="stat-icon">👦</div><div class="stat-value">${nam}</div><div class="stat-label">Nam</div></div>
    <div class="stat-card c5"><div class="stat-icon">👧</div><div class="stat-value">${nu}</div><div class="stat-label">Nữ</div></div>
    <div class="stat-card c4"><div class="stat-icon">⭐</div><div class="stat-value">${hoatDong}</div><div class="stat-label">Đang hoạt động</div></div>
  </div>

  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title">🏢 Thống kê theo tổ chức</div></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>STT</th><th>Tổ chức</th><th>Số ĐV</th><th>Tỷ lệ</th></tr></thead>
          <tbody>
            ${Object.entries(byOrg).sort((a,b)=>b[1]-a[1]).map(([org,count],i)=>`
              <tr>
                <td style="color:var(--text-muted)">${i+1}</td>
                <td>${org}</td>
                <td><span style="font-family:'Orbitron',sans-serif;color:var(--accent-cyan)">${count}</span></td>
                <td>
                  <div style="display:flex;align-items:center;gap:8px">
                    <div style="height:6px;background:rgba(0,200,255,0.15);border-radius:3px;flex:1">
                      <div style="height:100%;width:${Math.round(count/total*100)}%;background:linear-gradient(90deg,var(--accent-blue),var(--accent-cyan));border-radius:3px"></div>
                    </div>
                    <span style="font-size:11px;color:var(--text-muted);width:32px">${Math.round(count/total*100)}%</span>
                  </div>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="card">
      <div class="card-header"><div class="card-title">📅 Kết nạp theo năm</div></div>
      <div class="card-body">
        ${[2024,2025,2026].map(yr=>{
          const c = state.doanVien.filter(dv=>dv.ngayVaoDoan.includes('/'+yr)).length;
          return `
            <div style="margin-bottom:14px">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px">
                <span style="font-size:12px">${yr}</span>
                <span style="font-size:12px;font-family:'Orbitron',sans-serif;color:var(--accent-cyan)">${c} đoàn viên</span>
              </div>
              <div style="height:8px;background:rgba(255,255,255,0.05);border-radius:4px;overflow:hidden">
                <div style="height:100%;width:${Math.min(100,Math.round(c/total*100*3))}%;background:linear-gradient(90deg,var(--accent-blue),var(--accent-cyan));border-radius:4px;transition:width 0.5s"></div>
              </div>
            </div>
          `;
        }).join('')}
        <div class="divider"></div>
        <div style="text-align:center">
          <div style="color:var(--text-muted);font-size:11px;margin-bottom:4px">Đoàn viên chờ kết nạp</div>
          <div style="font-family:'Orbitron',sans-serif;font-size:24px;color:var(--accent-gold);font-weight:900">${choduyet}</div>
        </div>
      </div>
    </div>
  </div>
  `;
}

// ── PAGE: BAN CHẤP HÀNH ─────────────────────────────────────────
function renderBanChapHanh() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">BAN <span>CHẤP HÀNH</span></div>
      <div class="page-subtitle">Danh sách cán bộ Ban chấp hành Đoàn</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-ghost btn-sm" onclick="showToast('Xuất mẫu M1 thành công!','success')">📋 Xuất M1</button>
      <button class="btn btn-primary btn-sm" onclick="showToast('Đồng ý!','success')">✅ Đồng ý</button>
    </div>
  </div>
  <div class="card">
    <div class="card-header"><div class="card-title">🏛️ Danh sách BCH (${APP_DATA.banChapHanh.length} người)</div></div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>STT</th><th>Họ và tên</th><th>Chức vụ</th><th>Ngày sinh</th><th>Quê quán</th><th>Điện thoại</th><th>Email</th></tr></thead>
        <tbody>
          ${APP_DATA.banChapHanh.map((m,i)=>`
            <tr>
              <td style="color:var(--text-muted)">${i+1}</td>
              <td><div style="display:flex;align-items:center;gap:8px">
                <div class="avatar-ring" style="width:30px;height:30px;font-size:10px">${initials(m.hoTen)}</div>
                <span style="font-weight:600">${m.hoTen}</span>
              </div></td>
              <td><span class="tag ${m.chucVu.includes('Bí thư')?'tag-gold':m.chucVu.includes('Thường vụ')?'tag-violet':'tag-blue'}">${m.chucVu}</span></td>
              <td style="color:var(--text-secondary)">${m.ngaySinh||'—'}</td>
              <td style="font-size:11px;color:var(--text-secondary);max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${m.queQuan}</td>
              <td style="font-size:11px">${m.dienThoai||'—'}</td>
              <td style="font-size:11px;color:var(--accent-cyan)">${m.email||'—'}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </div>
  `;
}

// ── PAGE: KẾT NẠP ───────────────────────────────────────────────
function renderKetNap() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">KẾT NẠP <span>ĐOÀN VIÊN</span></div>
      <div class="page-subtitle">Quản lý hồ sơ kết nạp mới</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-primary btn-sm" onclick="openModal('ket-nap-moi')">➕ Tạo yêu cầu</button>
    </div>
  </div>
  <div class="grid-2">
    <div class="card">
      <div class="card-header"><div class="card-title">📋 Danh sách yêu cầu kết nạp</div></div>
      <div class="card-body">
        <div class="empty-state"><div class="empty-icon">📝</div><p style="margin-bottom:12px">Chưa có yêu cầu kết nạp mới</p>
          <button class="btn btn-primary" onclick="openModal('ket-nap-moi')">➕ Tạo yêu cầu mới</button>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title">✅ Cấp thẻ đoàn viên</div></div>
      <div class="card-body">
        <div class="form-group">
          <label class="form-label">Mã thẻ</label>
          <div style="display:flex;gap:8px">
            <input type="text" class="form-control" placeholder="Nhập mã thẻ...">
            <button class="btn btn-ghost" onclick="showToast('Cấp tự động thành công!','success')">⚡ Cấp tự động</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">Số Nghị quyết</label>
          <input type="text" class="form-control" placeholder="Số NQ chuẩn y kết nạp...">
        </div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="btn btn-primary w-full" onclick="showToast('Lưu thành công!','success')">💾 Lưu</button>
          <button class="btn btn-ghost">❌ Đóng</button>
        </div>
      </div>
    </div>
  </div>
  `;
}

// ── PAGE: CHUYỂN ĐI / ĐẾN ────────────────────────────────────────
function renderChuyenDiDen() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">CHUYỂN ĐI / <span>CHUYỂN ĐẾN</span></div>
      <div class="page-subtitle">Quản lý yêu cầu chuyển sinh hoạt đoàn viên</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-primary btn-sm" onclick="openModal('chuyen-di')">➕ Tạo yêu cầu</button>
    </div>
  </div>
  <div class="card">
    <div class="card-header">
      <div class="card-title">🔄 Danh sách yêu cầu chuyển đi/đến</div>
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>STT</th><th>Tổ chức yêu cầu</th><th>Ngày</th><th>Nội dung</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${APP_DATA.chuyenDiDen.map((c,i)=>`
            <tr>
              <td style="color:var(--text-muted)">${i+1}</td>
              <td>${c.toChucYeuCau}</td>
              <td style="font-size:11px;white-space:nowrap;color:var(--text-secondary)">${c.ngay}</td>
              <td style="max-width:250px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px" title="${c.noiDung}">${c.noiDung}</td>
              <td><span class="badge-status ${c.trangThai==='Đang xử lý'?'processing':'done'}">${c.trangThai}</span></td>
              <td>
                <div style="display:flex;gap:4px">
                  <button class="btn btn-ghost btn-sm" onclick="showToast('Đã chọn!','info')">👁️ Xem</button>
                  ${c.trangThai==='Đang xử lý'?`<button class="btn btn-success btn-sm" onclick="showToast('Xử lý thành công!','success')">✅ Duyệt</button>`:''}
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </div>
  `;
}

// ── PAGE: VĂN BẢN ──────────────────────────────────────────────
function renderVanBan() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">VĂN BẢN <span>CHỈ ĐẠO</span></div>
      <div class="page-subtitle">Quản lý và ban hành văn bản</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-primary btn-sm" onclick="openModal('van-ban-moi')">➕ Ban hành mới</button>
    </div>
  </div>
  <div class="card">
    <div class="card-body">
      <div class="toolbar">
        <div class="toolbar-search">
          <span>🔍</span>
          <input type="text" placeholder="Tìm kiếm văn bản...">
        </div>
        <select class="form-control" style="width:auto;padding:5px 10px;font-size:11px">
          <option>-- Loại văn bản --</option>
          <option>Thông báo</option><option>Công văn</option><option>Kế hoạch</option><option>Tài liệu sinh hoạt chi đoàn</option>
        </select>
      </div>
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>STT</th><th>Tên văn bản</th><th>Loại</th><th>Ngày ban hành</th><th>Trạng thái</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${APP_DATA.vanBan.map((v,i)=>`
            <tr>
              <td style="color:var(--text-muted)">${i+1}</td>
              <td style="max-width:280px;font-size:12px" title="${v.ten}">${v.ten}</td>
              <td><span class="tag ${v.loai==='Thông báo'?'tag-blue':v.loai==='Công văn'?'tag-gold':'tag-green'}" style="font-size:10px">${v.loai}</span></td>
              <td style="font-size:11px;white-space:nowrap;color:var(--text-secondary)">${v.ngayBanHanh}</td>
              <td><span class="badge-status done">Đã ban hành</span></td>
              <td>
                <div style="display:flex;gap:4px">
                  <button class="btn btn-ghost btn-sm" onclick="showToast('Xem văn bản','info')">👁️</button>
                  <button class="btn btn-ghost btn-sm" onclick="showToast('Tải xuống thành công!','success')">⬇️</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  </div>
  `;
}

// ── PAGE: QUẢN LÝ TỔ CHỨC ──────────────────────────────────────
function renderQuanLyToChuc() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">QUẢN LÝ <span>TỔ CHỨC</span></div>
      <div class="page-subtitle">Cấu trúc tổ chức Đoàn</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-ghost btn-sm" onclick="showToast('Đồng bộ thành công!','success')">🔄 Đồng bộ</button>
      <button class="btn btn-primary btn-sm" onclick="openModal('to-chuc-moi')">➕ Thêm mới</button>
    </div>
  </div>
  <div class="card">
    <div class="card-body">
      <div class="toolbar">
        <div class="toolbar-search">
          <span>🔍</span>
          <input type="text" placeholder="Tìm kiếm tổ chức...">
        </div>
        <select class="form-control" style="width:auto;padding:5px 10px;font-size:11px">
          <option>-- Loại tổ chức --</option><option>Khối trường học</option>
        </select>
        <button class="btn btn-ghost btn-sm" onclick="showToast('Xuất Excel tài khoản!','success')">📥 Xuất TK</button>
      </div>
    </div>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr><th>STT</th><th>Tên tổ chức</th><th>Loại</th><th>Cấp</th><th>Số đoàn viên</th><th>Thao tác</th></tr></thead>
        <tbody>
          ${APP_DATA.toChuc.map((tc,i)=>{
            const count = state.doanVien.filter(dv=>dv.toChuc===tc).length;
            return `
            <tr>
              <td style="color:var(--text-muted)">${i+1}</td>
              <td><span style="font-weight:600">${tc}</span></td>
              <td><span class="tag tag-blue">Khối trường học</span></td>
              <td><span class="tag tag-violet">${tc.includes('cơ sở')?'Đoàn cơ sở':'Chi đoàn'}</span></td>
              <td><span style="font-family:'Orbitron',sans-serif;color:var(--accent-cyan)">${count}</span></td>
              <td>
                <div style="display:flex;gap:4px">
                  <button class="btn btn-ghost btn-sm" onclick="showToast('Xem dữ liệu','info')">👁️</button>
                  <button class="btn btn-ghost btn-sm" onclick="showToast('Sửa tổ chức','info')">✏️</button>
                </div>
              </td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  </div>
  `;
}

// ── PAGE: QUẢN LÝ TÀI KHOẢN ───────────────────────────────────
function renderQuanLyTaiKhoan() {
  return `
  <div class="page-header">
    <div class="page-header-left">
      <div class="page-title">QUẢN LÝ <span>TÀI KHOẢN</span></div>
      <div class="page-subtitle">Phân quyền và quản lý tài khoản hệ thống</div>
    </div>
    <div class="page-header-right">
      <button class="btn btn-primary btn-sm" onclick="openModal('tai-khoan-moi')">➕ Thêm mới</button>
    </div>
  </div>
  <div class="grid-3-1">
    <div class="card">
      <div class="card-header"><div class="card-title">🔑 Danh sách tài khoản</div></div>
      <div class="card-body">
        <div class="toolbar">
          <div class="toolbar-search">
            <span>🔍</span><input type="text" placeholder="Tìm kiếm tài khoản...">
          </div>
        </div>
        <div class="empty-state"><div class="empty-icon">🔑</div><p style="margin-bottom:12px">Chưa có tài khoản nào được cấp</p>
          <button class="btn btn-primary" onclick="openModal('tai-khoan-moi')">➕ Thêm tài khoản</button>
        </div>
      </div>
    </div>
    <div class="card">
      <div class="card-header"><div class="card-title">🏢 Tổ chức trực thuộc</div></div>
      <div class="card-body" style="padding:0">
        <div style="max-height:400px;overflow-y:auto">
          ${APP_DATA.toChuc.map(tc=>`
            <div style="padding:8px 16px;border-bottom:1px solid var(--border-subtle);font-size:12px;display:flex;align-items:center;gap:8px">
              <span style="color:var(--accent-cyan)">🏢</span> ${tc}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </div>
  `;
}

// ── MODALS ─────────────────────────────────────────────────────
function openModal(type) {
  const backdrop = document.getElementById('modal-backdrop');
  const body = document.getElementById('modal-body');
  let content = '';

  if (type === 'them-doan-vien') {
    const isEdit = state.editItem;
    const m = isEdit ? state.doanVien.find(x=>x.stt===isEdit) : {};
    content = `
      <div class="modal-header">
        <div class="modal-title">${isEdit?'✏️ CẬP NHẬT':'➕ THÊM MỚI'} ĐOÀN VIÊN</div>
        <span class="modal-close" onclick="closeModal()">✕</span>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Họ tên (*)</label>
          <input type="text" class="form-control" id="m-hoten" value="${m.hoTen||''}" placeholder="Nhập họ và tên...">
        </div>
        <div class="form-group">
          <label class="form-label">Ngày sinh (*)</label>
          <input type="text" class="form-control" id="m-ngaysinh" value="${m.ngaySinh||''}" placeholder="dd/mm/yyyy">
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Ngày vào đoàn (*)</label>
          <input type="text" class="form-control" id="m-ngayvaodoan" value="${m.ngayVaoDoan||''}" placeholder="dd/mm/yyyy">
        </div>
        <div class="form-group">
          <label class="form-label">Giới tính</label>
          <select class="form-control" id="m-gioitinh">
            <option ${m.gioiTinh==='Nam'?'selected':''}>Nam</option>
            <option ${m.gioiTinh==='Nữ'?'selected':''}>Nữ</option>
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Chức vụ</label>
          <select class="form-control" id="m-chucvu">
            ${['Đoàn viên','Ủy viên BCH','Ủy viên Ban Thường vụ','Phó Bí thư','Bí thư Đoàn cơ sở']
              .map(cv=>`<option ${m.chucVu===cv?'selected':''}>${cv}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Tổ chức</label>
          <select class="form-control" id="m-tochuc">
            ${APP_DATA.toChuc.map(tc=>`<option ${m.toChuc===tc?'selected':''}>${tc}</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">CMND/CCCD (*)</label>
          <input type="text" class="form-control" placeholder="Nhập CMND/CCCD...">
        </div>
        <div class="form-group">
          <label class="form-label">Điện thoại (*)</label>
          <input type="text" class="form-control" placeholder="Số điện thoại...">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Email (*)</label>
        <input type="email" class="form-control" placeholder="email@gmail.com">
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost" onclick="closeModal()">❌ Đóng</button>
        <button class="btn btn-primary" onclick="saveDoanVien(${isEdit||0})">💾 Lưu lại</button>
      </div>
    `;
  } else if (type === 'van-ban-moi') {
    content = `
      <div class="modal-header">
        <div class="modal-title">📄 BAN HÀNH VĂN BẢN</div>
        <span class="modal-close" onclick="closeModal()">✕</span>
      </div>
      <div class="form-group">
        <label class="form-label">Tên văn bản (*)</label>
        <input type="text" class="form-control" placeholder="Nhập tên văn bản...">
      </div>
      <div class="form-row">
        <div class="form-group">
          <label class="form-label">Loại văn bản</label>
          <select class="form-control">
            <option>Thông báo</option><option>Công văn</option><option>Kế hoạch</option><option>Tài liệu sinh hoạt chi đoàn</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Ngày ban hành</label>
          <input type="text" class="form-control" placeholder="dd/mm/yyyy">
        </div>
      </div>
      <div class="form-group">
        <label class="form-label">Tệp đính kèm</label>
        <input type="file" class="form-control">
      </div>
      <div class="modal-footer">
        <button class="btn btn-ghost" onclick="closeModal()">❌ Đóng</button>
        <button class="btn btn-primary" onclick="closeModal();showToast('Ban hành thành công!','success')">📤 Ban hành</button>
      </div>
    `;
  } else {
    content = `
      <div class="modal-header">
        <div class="modal-title">⚙️ ${type.toUpperCase()}</div>
        <span class="modal-close" onclick="closeModal()">✕</span>
      </div>
      <div class="empty-state"><div class="empty-icon">🔧</div><p>Form đang cập nhật...</p></div>
      <div class="modal-footer">
        <button class="btn btn-ghost" onclick="closeModal()">❌ Đóng</button>
        <button class="btn btn-primary" onclick="closeModal();showToast('Lưu thành công!','success')">💾 Lưu</button>
      </div>
    `;
  }

  body.innerHTML = content;
  backdrop.classList.add('open');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  state.editItem = null;
}

function saveDoanVien(stt) {
  const hoTen = document.getElementById('m-hoten')?.value?.trim();
  if (!hoTen) { showToast('Vui lòng nhập họ tên!','info'); return; }

  if (stt) {
    const idx = state.doanVien.findIndex(x=>x.stt===stt);
    if (idx !== -1) {
      state.doanVien[idx].hoTen = hoTen;
      state.doanVien[idx].ngaySinh = document.getElementById('m-ngaysinh')?.value || state.doanVien[idx].ngaySinh;
      state.doanVien[idx].chucVu = document.getElementById('m-chucvu')?.value || state.doanVien[idx].chucVu;
      state.doanVien[idx].toChuc = document.getElementById('m-tochuc')?.value || state.doanVien[idx].toChuc;
    }
    showToast('Cập nhật thành công!', 'success');
  } else {
    const newStt = Math.max(...state.doanVien.map(x=>x.stt)) + 1;
    state.doanVien.push({
      stt: newStt,
      hoTen,
      ngaySinh: document.getElementById('m-ngaysinh')?.value || '01/01/2006',
      ngayVaoDoan: document.getElementById('m-ngayvaodoan')?.value || new Date().toLocaleDateString('vi-VN'),
      chucVu: document.getElementById('m-chucvu')?.value || 'Đoàn viên',
      gioiTinh: document.getElementById('m-gioitinh')?.value || 'Nam',
      toChuc: document.getElementById('m-tochuc')?.value || APP_DATA.toChuc[0],
      trangThai: 'Hoạt động',
    });
    showToast('Thêm mới thành công!', 'success');
  }
  closeModal();
  // re-render table if on that page
  renderDVTable();
}

function editDoanVien(stt) {
  state.editItem = stt;
  openModal('them-doan-vien');
}

function deleteDoanVien(stt) {
  if (confirm('Xác nhận xóa đoàn viên này?')) {
    state.doanVien = state.doanVien.filter(x=>x.stt!==stt);
    renderDVTable();
    showToast('Đã xóa đoàn viên!','success');
  }
}

// ── PROFILE ─────────────────────────────────────────────────────
function searchProfileDV(val) {
  const res = document.getElementById('profile-results');
  if (!res) return;
  const filtered = val ? state.doanVien.filter(dv=>dv.hoTen.toLowerCase().includes(val.toLowerCase())).slice(0,10) : state.doanVien.slice(0,10);
  res.innerHTML = filtered.map(dv => `
    <div class="activity-item" style="padding:8px;border-radius:8px;cursor:pointer;margin-bottom:4px;border:1px solid var(--border-subtle)" onclick="showDVProfile(${dv.stt})">
      <div class="avatar-ring" style="width:32px;height:32px;font-size:11px">${initials(dv.hoTen)}</div>
      <div style="flex:1">
        <div style="font-size:12px;font-weight:600">${dv.hoTen}</div>
        <div style="font-size:11px;color:var(--text-muted)">${dv.toChuc}</div>
      </div>
      <span class="badge-status ${dv.trangThai==='Hoạt động'?'active':'pending'}">${dv.trangThai}</span>
    </div>
  `).join('') || '<div class="empty-state"><div class="empty-icon">🔍</div><p>Không tìm thấy</p></div>';
}

function showDVProfile(stt) {
  const m = state.doanVien.find(x=>x.stt===stt);
  if (!m) return;
  const card = document.getElementById('dv-profile-card');
  if (!card) return;
  card.innerHTML = `
    <div class="card-header"><div class="card-title">👤 Hồ sơ đoàn viên</div>
      <button class="btn btn-ghost btn-sm" onclick="editDoanVien(${m.stt})">✏️ Sửa</button>
    </div>
    <div class="card-body">
      <div style="text-align:center;padding:20px 0 16px">
        <div class="avatar-ring" style="width:64px;height:64px;font-size:22px;margin:0 auto 12px">${initials(m.hoTen)}</div>
        <div style="font-size:15px;font-weight:700;margin-bottom:4px">${m.hoTen}</div>
        <div style="color:var(--accent-cyan);font-size:12px;margin-bottom:8px">${m.chucVu}</div>
        <span class="badge-status ${m.trangThai==='Hoạt động'?'active':'pending'}">${m.trangThai}</span>
      </div>
      <div class="divider"></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        ${[['Ngày sinh',m.ngaySinh],['Ngày vào đoàn',m.ngayVaoDoan],['Giới tính',m.gioiTinh],['Tổ chức',m.toChuc]].map(([k,v])=>`
          <div>
            <div style="font-size:10px;color:var(--text-muted);text-transform:uppercase;margin-bottom:2px">${k}</div>
            <div style="font-size:12px;font-weight:600">${v}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ── UTILS ──────────────────────────────────────────────────────
function initials(name) {
  if (!name) return '?';
  const parts = name.trim().split(' ');
  return parts.length >= 2 ? (parts[parts.length-2][0]+parts[parts.length-1][0]).toUpperCase() : name.slice(0,2).toUpperCase();
}

function showToast(msg, type='info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span>${type==='success'?'✅':'ℹ️'}</span> ${msg}`;
  container.appendChild(toast);
  setTimeout(() => { toast.style.opacity='0'; toast.style.transform='translateX(20px)'; toast.style.transition='all 0.3s'; setTimeout(()=>toast.remove(),300); }, 2800);
}

function setupHeaderSearch() {
  const inp = document.getElementById('header-search');
  if (!inp) return;
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter' && inp.value.trim()) {
      navigate('ds-doan-vien');
      setTimeout(() => {
        const dvSearch = document.getElementById('search-dv');
        if (dvSearch) { dvSearch.value = inp.value; searchDoanVien(inp.value); }
      }, 100);
    }
  });
}

function initPageEvents(page) {
  if (page === 'ds-doan-vien') initDanhSachEvents();
}

// ── BOTTOM NAV ─────────────────────────────────────────────────
function initBottomNav() {
  document.querySelectorAll('.bottom-nav-item').forEach(el => {
    el.addEventListener('click', () => navigate(el.dataset.page));
  });
}

document.addEventListener('DOMContentLoaded', initBottomNav);
