// Data Cleanup Module - Run from Admin Dashboard
// No Cloud Functions needed - runs in browser

const DataCleanup = {
  // Cleanup old complaints (1 year retention)
  async cleanupOldComplaints() {
    const oneYearAgo = Date.now() - (365 * 24 * 60 * 60 * 1000);
    const complaintsRef = firebase.database().ref('complaints');
    
    try {
      const snapshot = await complaintsRef.once('value');
      const complaints = snapshot.val();
      let deletedCount = 0;
      
      if (complaints) {
        const updates = {};
        
        for (const [id, complaint] of Object.entries(complaints)) {
          const timestamp = complaint.timestamp || 0;
          if (timestamp < oneYearAgo) {
            updates[`complaints/${id}`] = null; // Mark for deletion
            deletedCount++;
          }
        }
        
        if (deletedCount > 0) {
          await firebase.database().ref().update(updates);
          console.log(`✅ Deleted ${deletedCount} old complaints`);
          return { success: true, deleted: deletedCount };
        }
      }
      
      console.log('✅ No old complaints to delete');
      return { success: true, deleted: 0 };
    } catch (error) {
      console.error('❌ Cleanup failed:', error);
      return { success: false, error: error.message };
    }
  },

  // Cleanup resolved SOS alerts (24 hour retention)
  async cleanupResolvedSOS() {
    const oneDayAgo = Date.now() - (24 * 60 * 60 * 1000);
    const sosRef = firebase.database().ref('sos_alerts');
    
    try {
      const snapshot = await sosRef.once('value');
      const alerts = snapshot.val();
      let deletedCount = 0;
      
      if (alerts) {
        const updates = {};
        
        for (const [id, alert] of Object.entries(alerts)) {
          const timestamp = alert.timestamp || 0;
          const isResolved = alert.status === 'resolved' || alert.resolved === true;
          
          if (isResolved && timestamp < oneDayAgo) {
            updates[`sos_alerts/${id}`] = null;
            deletedCount++;
          }
        }
        
        if (deletedCount > 0) {
          await firebase.database().ref().update(updates);
          console.log(`✅ Deleted ${deletedCount} resolved SOS alerts`);
          return { success: true, deleted: deletedCount };
        }
      }
      
      console.log('✅ No resolved SOS alerts to delete');
      return { success: true, deleted: 0 };
    } catch (error) {
      console.error('❌ SOS cleanup failed:', error);
      return { success: false, error: error.message };
    }
  },

  // Manual database backup (export to JSON)
  async backupDatabase() {
    try {
      const snapshot = await firebase.database().ref().once('value');
      const data = snapshot.val();
      
      const backup = {
        timestamp: new Date().toISOString(),
        data: data
      };
      
      // Download as JSON file
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `backup-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      
      console.log('✅ Database backup downloaded');
      return { success: true, timestamp: backup.timestamp };
    } catch (error) {
      console.error('❌ Backup failed:', error);
      return { success: false, error: error.message };
    }
  },

  // Run all cleanup tasks
  async runAllCleanup() {
    console.log('🔧 Starting data cleanup...');
    
    const results = {
      complaints: await this.cleanupOldComplaints(),
      sos: await this.cleanupResolvedSOS(),
      timestamp: new Date().toISOString()
    };
    
    console.log('✅ Cleanup complete:', results);
    return results;
  },

  // Initialize automatic cleanup (runs when admin opens dashboard)
  initAutoCleanup() {
    // Run cleanup when admin dashboard loads
    console.log('🔧 Auto-cleanup initialized');
    
    // Run immediately
    setTimeout(() => this.runAllCleanup(), 2000);
    
    // Run every 6 hours while dashboard is open
    setInterval(() => this.runAllCleanup(), 6 * 60 * 60 * 1000);
  }
};

// Auto-initialize when script loads
if (typeof firebase !== 'undefined') {
  console.log('📦 Data Cleanup Module loaded');
} else {
  console.warn('⚠️ Firebase not found - cleanup module inactive');
}
