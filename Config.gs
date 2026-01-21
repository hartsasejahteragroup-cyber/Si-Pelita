/**
• Config.gs - Single Source of Truth untuk Struktur Database Si Pelita
• 
• SEMUA struktur database didefinisikan di sini.
• Setiap perubahan struktur harus dilakukan melalui file ini.
• System akan otomatis menyesuaikan Spreadsheet sesuai definisi ini.
 */


var CONFIG = {
  // Metadata Aplikasi
  APP_NAME: 'Si Pelita',
  APP_VERSION: '1.0.0',


  // Konfigurasi Spreadsheet
  SPREADSHEET_ID: '', // Akan diisi otomatis saat pertama kali run


  // Batas Waktu Entry Data
  ENTRY_START_DAY: 1,
  ENTRY_END_DAY: 25,


  // Definisi Role User
  ROLES: {
    SUPER_ADMIN: 'super_admin',
    DINAS: 'dinas',
    PUSKESMAS: 'puskesmas',
    KADER: 'kader'
  },


  // Definisi Siklus Hidup ILP (9 Sasaran)
  SIKLUS_HIDUP: {
    IBU_HAMIL: 'ibu_hamil',
    IBU_NIFAS: 'ibu_nifas',
    BAYI: 'bayi',
    BALITA: 'balita',
    ANAK_PRA_SEKOLAH: 'anak_pra_sekolah',
    ANAK_USIA_SEKOLAH: 'anak_usia_sekolah',
    REMAJA: 'remaja',
    USIA_PRODUKTIF: 'usia_produktif',
    LANSIA: 'lansia'
  },


  // Status Validasi Data
  STATUS: {
    DRAFT: 'draft',
    VALIDATED: 'validated',
    REJECTED: 'rejected'
  },


  // Jenis Kunjungan
  JENIS_KUNJUNGAN: {
    POSYANDU: 'posyandu',
    RUMAH: 'rumah'
  },


  // Indikator PHBS
  PHBS_INDICATORS: {
    AIR_BERSIH: 'air_bersih',
    JAMBAN_SEHAT: 'jamban_sehat',
    SAMPAH: 'sampah',
    LARVA: 'larva',
    MEROKOK: 'merokok',
    KF_RUMAH: 'kf_rumah',
    KF_PEKARANGAN: 'kf_pekarangan',
    AKI_1000_HP: 'aki_1000_hp'
  },


  // ========================================
  // DEFINISI STRUKTUR DATABASE (SHEETS & COLUMNS)
  // ========================================


  DATABASE_STRUCTURE: {
    // Sheet: users - Data user sistem
    users: {
      name: 'users',
      description: 'Data pengguna sistem',
      columns: [
        { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique user ID' },
        { name: 'email', type: 'TEXT', required: true, unique: true, description: 'Email user' },
        { name: 'nama', type: 'TEXT', required: true, description: 'Nama lengkap' },
        { name: 'role', type: 'TEXT', required: true, description: 'Role user' },
        { name: 'puskesmas_id', type: 'TEXT', required: false, description: 'ID puskesmas (jika applicable)' },
        { name: 'desa_id', type: 'TEXT', required: false, description: 'ID desa (jika applicable)' },
        { name: 'posyandu_id', type: 'TEXT', required: false, description: 'ID posyandu (jika applicable)' },
        { name: 'is_active', type: 'BOOLEAN', required: true, description: 'Status aktif user' },
        { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
        { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
      ]
    },


// Sheet: puskesmas - Data Puskesmas
puskesmas: {
  name: 'puskesmas',
  description: 'Data Puskesmas',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique ID Puskesmas' },
    { name: 'nama', type: 'TEXT', required: true, description: 'Nama Puskesmas' },
    { name: 'alamat', type: 'TEXT', required: true, description: 'Alamat lengkap' },
    { name: 'kecamatan', type: 'TEXT', required: true, description: 'Kecamatan' },
    { name: 'kabupaten', type: 'TEXT', required: true, description: 'Kabupaten/Kota' },
    { name: 'telepon', type: 'TEXT', required: false, description: 'Nomor telepon' },
    { name: 'is_active', type: 'BOOLEAN', required: true, description: 'Status aktif' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
    { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
  ]
},

// Sheet: desa - Data Desa
desa: {
  name: 'desa',
  description: 'Data Desa/Kelurahan',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique ID Desa' },
    { name: 'puskesmas_id', type: 'TEXT', required: true, description: 'ID Puskesmas parent' },
    { name: 'nama', type: 'TEXT', required: true, description: 'Nama Desa/Kelurahan' },
    { name: 'kecamatan', type: 'TEXT', required: true, description: 'Kecamatan' },
    { name: 'is_active', type: 'BOOLEAN', required: true, description: 'Status aktif' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
    { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
  ]
},

// Sheet: posyandu - Data Posyandu
posyandu: {
  name: 'posyandu',
  description: 'Data Posyandu',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique ID Posyandu' },
    { name: 'desa_id', type: 'TEXT', required: true, description: 'ID Desa parent' },
    { name: 'puskesmas_id', type: 'TEXT', required: true, description: 'ID Puskesmas parent' },
    { name: 'nama', type: 'TEXT', required: true, description: 'Nama Posyandu' },
    { name: 'alamat', type: 'TEXT', required: false, description: 'Alamat' },
    { name: 'hari_kunjungan', type: 'TEXT', required: true, description: 'Hari kunjungan rutin' },
    { name: 'waktu_kunjungan', type: 'TEXT', required: false, description: 'Jam kunjungan' },
    { name: 'kader_id', type: 'TEXT', required: false, description: 'ID Kader ketua' },
    { name: 'is_active', type: 'BOOLEAN', required: true, description: 'Status aktif' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
    { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
  ]
},

// Sheet: warga - Data Warga (Master Data)
warga: {
  name: 'warga',
  description: 'Data Warga - Satu warga satu ID seumur hidup',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique Warga ID (seumur hidup)' },
    { name: 'nik', type: 'TEXT', required: true, description: 'NIK (opsional, jika ada)' },
    { name: 'nama', type: 'TEXT', required: true, description: 'Nama lengkap' },
    { name: 'jenis_kelamin', type: 'TEXT', required: true, description: 'L/P' },
    { name: 'tanggal_lahir', type: 'DATE', required: true, description: 'Tanggal lahir' },
    { name: 'tanggal_meninggal', type: 'DATE', required: false, description: 'Tanggal meninggal (jika ada)' },
    { name: 'alamat', type: 'TEXT', required: true, description: 'Alamat lengkap' },
    { name: 'desa_id', type: 'TEXT', required: true, description: 'ID Desa' },
    { name: 'puskesmas_id', type: 'TEXT', required: true, description: 'ID Puskesmas' },
    { name: 'posyandu_id', type: 'TEXT', required: true, description: 'ID Posyandu terdekat' },
    { name: 'no_hp', type: 'TEXT', required: false, description: 'Nomor HP' },
    { name: 'nama_ayah', type: 'TEXT', required: false, description: 'Nama ayah' },
    { name: 'nama_ibu', type: 'TEXT', required: false, description: 'Nama ibu' },
    { name: 'is_active', type: 'BOOLEAN', required: true, description: 'Status aktif' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
    { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
  ]
},

// Sheet: kunjungan - Data Kunjungan (Posyandu & Rumah)
kunjungan: {
  name: 'kunjungan',
  description: 'Data Kunjungan Posyandu dan Kunjungan Rumah',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique Kunjungan ID' },
    { name: 'warga_id', type: 'TEXT', required: true, description: 'ID Warga' },
    { name: 'posyandu_id', type: 'TEXT', required: true, description: 'ID Posyandu' },
    { name: 'desa_id', type: 'TEXT', required: true, description: 'ID Desa' },
    { name: 'puskesmas_id', type: 'TEXT', required: true, description: 'ID Puskesmas' },
    { name: 'tanggal_kunjungan', type: 'DATE', required: true, description: 'Tanggal kunjungan' },
    { name: 'jenis_kunjungan', type: 'TEXT', required: true, description: 'posyandu/rumah' },
    { name: 'siklus_hidup', type: 'TEXT', required: true, description: 'Siklus hidup saat kunjungan' },
    { name: 'berat_badan', type: 'NUMBER', required: false, description: 'Berat badan (kg)' },
    { name: 'tinggi_badan', type: 'NUMBER', required: false, description: 'Tinggi badan (cm)' },
    { name: 'lingkar_kepala', type: 'NUMBER', required: false, description: 'Lingkar kepala (cm)' },
    { name: 'lingkar_lengan_atas', type: 'NUMBER', required: false, description: 'LILA (cm)' },
    { name: 'tekanan_darah_sistolik', type: 'NUMBER', required: false, description: 'Tekanan darah sistolik' },
    { name: 'tekanan_darah_diastolik', type: 'NUMBER', required: false, description: 'Tekanan darah diastolik' },
    { name: 'kondisi_gizi', type: 'TEXT', required: false, description: 'Status gizi' },
    { name: 'pemberian_imunisasi', type: 'TEXT', required: false, description: 'Imunisasi yang diberikan' },
    { name: 'pemberian_vit_a', type: 'BOOLEAN', required: false, description: 'Vitamin A diberikan' },
    { name: 'keterangan', type: 'TEXT', required: false, description: 'Keterangan tambahan' },
    { name: 'status', type: 'TEXT', required: true, description: 'draft/validated/rejected' },
    { name: 'kader_id', type: 'TEXT', required: true, description: 'ID Kader yang entry' },
    { name: 'validated_by', type: 'TEXT', required: false, description: 'ID Admin yang validasi' },
    { name: 'validated_at', type: 'DATETIME', required: false, description: 'Waktu validasi' },
    { name: 'catatan_validasi', type: 'TEXT', required: false, description: 'Catatan saat validasi' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
    { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
  ]
},

// Sheet: phbs - Data PHBS
phbs: {
  name: 'phbs',
  description: 'Data Perilaku Hidup Bersih dan Sehat',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique PHBS ID' },
    { name: 'kunjungan_id', type: 'TEXT', required: true, description: 'ID Kunjungan terkait' },
    { name: 'warga_id', type: 'TEXT', required: true, description: 'ID Warga' },
    { name: 'posyandu_id', type: 'TEXT', required: true, description: 'ID Posyandu' },
    { name: 'desa_id', type: 'TEXT', required: true, description: 'ID Desa' },
    { name: 'puskesmas_id', type: 'TEXT', required: true, description: 'ID Puskesmas' },
    { name: 'tanggal', type: 'DATE', required: true, description: 'Tanggal pencatatan' },
    { name: 'air_bersih', type: 'BOOLEAN', required: true, description: 'Menggunakan air bersih' },
    { name: 'jamban_sehat', type: 'BOOLEAN', required: true, description: 'Menggunakan jamban sehat' },
    { name: 'penanganan_sampah', type: 'BOOLEAN', required: true, description: 'Penanganan sampah baik' },
    { name: 'pemberantasan_larva', type: 'BOOLEAN', required: true, description: 'Memberantas jentik nyamuk' },
    { name: 'merokok', type: 'BOOLEAN', required: true, description: 'Tidak merokok di rumah' },
    { name: 'kf_rumah', type: 'BOOLEAN', required: true, description: 'Keluarga Farmasi di rumah' },
    { name: 'kf_pekarangan', type: 'BOOLEAN', required: true, description: 'Keluarga Farmasi di pekarangan' },
    { name: 'aki_1000_hp', type: 'BOOLEAN', required: true, description: 'AKI 1000 HP (untuk ibu hamil)' },
    { name: 'keterangan', type: 'TEXT', required: false, description: 'Keterangan tambahan' },
    { name: 'status', type: 'TEXT', required: true, description: 'draft/validated/rejected' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu dibuat' },
    { name: 'updated_at', type: 'DATETIME', required: false, description: 'Waktu diupdate' }
  ]
},

// Sheet: activity_log - Audit Trail
activity_log: {
  name: 'activity_log',
  description: 'Log aktivitas sistem untuk audit',
  columns: [
    { name: 'id', type: 'TEXT', required: true, unique: true, description: 'Unique Log ID' },
    { name: 'user_id', type: 'TEXT', required: true, description: 'ID User yang melakukan aksi' },
    { name: 'user_email', type: 'TEXT', required: true, description: 'Email user' },
    { name: 'user_role', type: 'TEXT', required: true, description: 'Role user' },
    { name: 'action', type: 'TEXT', required: true, description: 'Jenis aksi (CREATE/UPDATE/DELETE/VALIDATE/etc)' },
    { name: 'table_name', type: 'TEXT', required: true, description: 'Nama tabel/sheet' },
    { name: 'record_id', type: 'TEXT', required: false, description: 'ID record yang diubah' },
    { name: 'old_data', type: 'JSON', required: false, description: 'Data sebelum perubahan' },
    { name: 'new_data', type: 'JSON', required: false, description: 'Data setelah perubahan' },
    { name: 'ip_address', type: 'TEXT', required: false, description: 'IP Address' },
    { name: 'description', type: 'TEXT', required: false, description: 'Deskripsi aktivitas' },
    { name: 'created_at', type: 'DATETIME', required: true, description: 'Waktu aktivitas' }
  ]
},

// Sheet: system_config - Konfigurasi Sistem
system_config: {
  name: 'system_config',
  description: 'Konfigurasi sistem',
  columns: [
    { name: 'key', type: 'TEXT', required: true, unique: true, description: 'Key konfigurasi' },
    { name: 'value', type: 'TEXT', required: true, description: 'Value konfigurasi' },
    { name: 'description', type: 'TEXT', required: false, description: 'Deskripsi' },
    { name: 'updated_at', type: 'DATETIME', required: true, description: 'Waktu update' }
  ]
}

  },


  // ========================================
  // VALIDATION RULES
  // ========================================


  VALIDATION: {
    // Validasi tanggal entry
    isEntryPeriodValid: function(date) {
      var d = date || new Date();
      var day = d.getDate();
      return day >= CONFIG.ENTRY_START_DAY && day <= CONFIG.ENTRY_END_DAY;
    },


// Validasi role
isValidRole: function(role) {
  return Object.values(CONFIG.ROLES).indexOf(role) !== -1;
},

// Validasi siklus hidup
isValidSiklusHidup: function(siklus) {
  return Object.values(CONFIG.SIKLUS_HIDUP).indexOf(siklus) !== -1;
},

// Validasi jenis kunjungan
isValidJenisKunjungan: function(jenis) {
  return Object.values(CONFIG.JENIS_KUNJUNGAN).indexOf(jenis) !== -1;
},

// Validasi status
isValidStatus: function(status) {
  return Object.values(CONFIG.STATUS).indexOf(status) !== -1;
}

  }
};


/**
• Fungsi helper untuk mendapatkan spreadsheet
 */
function getSpreadsheet() {
  if (CONFIG.SPREADSHEET_ID) {
 return SpreadsheetApp.openById(CONFIG.SPREADSHEET_ID);
  }
  return SpreadsheetApp.getActiveSpreadsheet();
}


/**
• Fungsi helper untuk menghasilkan ID unik
 */
function generateId(prefix) {
  var timestamp = new Date().getTime();
  var random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return prefix + '_' + timestamp + '_' + random;
}
