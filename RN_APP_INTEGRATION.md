# React Native App - Good Civilian Reports Integration

## Quick Setup

### 1. Install Firebase SDK (if not already done)
```bash
npm install firebase
# or
yarn add firebase
```

### 2. Firebase Configuration

Create or update `src/config/firebase.js`:

```javascript
import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyDyQ1dRUi6b2wu1Vnv9UnYpV4nmcDNp0v8",
  authDomain: "kk-missingcomplaint.firebaseapp.com",
  databaseURL: "https://kk-missingcomplaint-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "kk-missingcomplaint",
  storageBucket: "kk-missingcomplaint.firebasestorage.app",
  messagingSenderId: "611392634594",
  appId: "1:611392634594:web:880f808e07eed2fd1468bb",
  measurementId: "G-9VJC9Y53SH"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);
export const storage = getStorage(app);
```

### 3. Create Good Civilian Screen Component

`src/screens/GoodCivilianReports.jsx`:

```javascript
import React, { useState, useEffect } from 'react';
import { View, Text, Image, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import { ref, onChildAdded, query, limitToLast } from 'firebase/database';
import { db } from '../config/firebase';

export default function GoodCivilianReports() {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const reportsRef = query(ref(db, 'goodcivilian'), limitToLast(50));
    
    const unsubscribe = onChildAdded(reportsRef, (snapshot) => {
      const report = {
        id: snapshot.key,
        ...snapshot.val()
      };
      
      setReports(prev => [report, ...prev]); // Add new reports to top
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const renderReport = ({ item }) => {
    const { username, mobile, extras, timestamp } = item;
    const imageUrl = extras?.imageUrl;
    const foundItems = extras?.foundItems || [];
    const location = extras?.foundLocation || 'Not specified';
    const condition = extras?.condition || 'Unknown';

    return (
      <View style={styles.reportCard}>
        <View style={styles.header}>
          <Text style={styles.username}>{username}</Text>
          <Text style={styles.timestamp}>
            {new Date(timestamp).toLocaleString()}
          </Text>
        </View>

        <View style={styles.details}>
          <Text style={styles.label}>Found Items:</Text>
          <Text style={styles.value}>{foundItems.join(', ')}</Text>

          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>{location}</Text>

          <Text style={styles.label}>Condition:</Text>
          <Text style={styles.value}>{condition}</Text>

          <Text style={styles.label}>Mobile:</Text>
          <Text style={styles.value}>{mobile}</Text>
        </View>

        {imageUrl && (
          <Image 
            source={{ uri: imageUrl }}
            style={styles.image}
            resizeMode="cover"
          />
        )}

        <Text style={styles.description}>{item.details}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
        <Text style={styles.loadingText}>Loading reports...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Good Civilian Reports</Text>
      <FlatList
        data={reports}
        renderItem={renderReport}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No reports yet</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#666',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  list: {
    padding: 12,
  },
  reportCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    paddingBottom: 8,
  },
  username: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  timestamp: {
    fontSize: 12,
    color: '#999',
  },
  details: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginTop: 6,
  },
  value: {
    fontSize: 14,
    color: '#333',
    marginBottom: 4,
  },
  image: {
    width: '100%',
    height: 200,
    borderRadius: 8,
    marginVertical: 12,
    backgroundColor: '#f0f0f0',
  },
  description: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
    marginTop: 8,
  },
  emptyText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 32,
  },
});
```

### 4. Add to Navigation

Update your app's navigation to include the new screen:

```javascript
import GoodCivilianReports from './src/screens/GoodCivilianReports';

// In your navigator:
<Stack.Screen 
  name="GoodCivilianReports" 
  component={GoodCivilianReports}
  options={{ title: 'Good Civilian Reports' }}
/>
```

---

## Alternative: Hook-Based Implementation

If you prefer a custom hook:

`src/hooks/useGoodCivilianReports.js`:

```javascript
import { useState, useEffect } from 'react';
import { ref, onChildAdded, query, limitToLast } from 'firebase/database';
import { db } from '../config/firebase';

export function useGoodCivilianReports(limit = 50) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const reportsRef = query(ref(db, 'goodcivilian'), limitToLast(limit));
      
      const unsubscribe = onChildAdded(reportsRef, 
        (snapshot) => {
          const report = {
            id: snapshot.key,
            ...snapshot.val()
          };
          setReports(prev => [report, ...prev]);
          setLoading(false);
        },
        (err) => {
          console.error('Error fetching reports:', err);
          setError(err.message);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  }, [limit]);

  return { reports, loading, error };
}
```

Usage:
```javascript
import { useGoodCivilianReports } from '../hooks/useGoodCivilianReports';

function MyComponent() {
  const { reports, loading, error } = useGoodCivilianReports(30);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return (
    <FlatList
      data={reports}
      renderItem={({ item }) => <ReportCard report={item} />}
      keyExtractor={item => item.id}
    />
  );
}
```

---

## Data Structure Reference

Each report object has:

```typescript
interface GoodCivilianReport {
  id: string;
  username: string;
  mobile: string;
  address: string;
  missingObject: string;  // e.g., "found: wallet, keys"
  details: string;
  timestamp: string;      // ISO 8601
  language: string;
  sourceForm: "civilian";
  extras: {
    foundItems: string[];
    otherItem: string | null;
    foundLocation: string;
    foundAt: string;
    handoverPreference: "now" | "later";
    condition: "excellent" | "good" | "damaged" | "";
    reportType: "good-civilian-found";
    imageUrl: string | null;
    imageMime: "image/jpeg" | null;
    storagePath: string | null;
  };
}
```

---

## Tips

### Performance
- Use `limitToLast(50)` to avoid loading too many reports
- Add pagination with `endBefore()` for infinite scroll
- Cache images with React Native Fast Image

### Filtering
```javascript
// Filter by date range
const last7Days = Date.now() - 7 * 24 * 60 * 60 * 1000;
const filtered = reports.filter(r => 
  new Date(r.timestamp).getTime() > last7Days
);

// Filter by item type
const walletReports = reports.filter(r => 
  r.extras?.foundItems?.includes('wallet')
);
```

### Notifications
Use Firebase Cloud Messaging to notify users of new reports:

```javascript
import messaging from '@react-native-firebase/messaging';

messaging().onMessage(async remoteMessage => {
  if (remoteMessage.data?.type === 'good-civilian-report') {
    // Show local notification
    showNotification('New Good Civilian Report', remoteMessage.data.message);
  }
});
```

---

## Testing

1. Submit a report from the kiosk with a photo
2. Open RN app → should see new report appear immediately
3. Tap image → should load and display correctly
4. Check that all fields are populated

---

That's it! Your React Native app is now ready to receive and display Good Civilian reports with images. 🎉
