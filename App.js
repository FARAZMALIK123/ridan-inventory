import React, { Component, useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ActivityIndicator, View, Button, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';
import { auth, db } from './firebase';

import LoginScreen from './screens/LoginScreen';
// Manager Screens
import DashboardScreen from './screens/DashboardScreen';
import InventoryScreen from './screens/InventoryScreen';
import ActionScreen from './screens/ActionScreen';
import SettingsScreen from './screens/SettingsScreen';
import PendingDemandsScreen from './screens/PendingDemandsScreen';
import ManualEntryScreen from './screens/ManualEntryScreen';
import HistoryScreen from './screens/HistoryScreen';
import IssueScreen from './screens/IssueScreen';
import VendorBillsScreen from './screens/VendorBillsScreen';
import AddVendorBillScreen from './screens/AddVendorBillScreen';
import CreateGoodsIssueScreen from './screens/CreateGoodsIssueScreen';
import MasterDataScreen from './screens/MasterDataScreen';
import VendorBillsReportScreen from './screens/VendorBillsReportScreen';
import ReportsHubScreen from './screens/ReportsHubScreen';
// Dept Head Screens
import DemandScreen from './screens/DemandScreen';

class ErrorBoundary extends Component {
  state = { hasError: false, error: null };
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }
  componentDidCatch(error, errorInfo) {
    console.error("ErrorBoundary caught:", error, errorInfo);
  }
  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>App Error Occurred</Text>
          <ScrollView style={styles.errorBox}>
            <Text style={styles.errorText}>{this.state.error?.toString()}</Text>
          </ScrollView>
          <Button title="Restart App" onPress={() => this.setState({ hasError: false, error: null })} color="#2196F3" />
        </View>
      );
    }
    return this.props.children;
  }
}

const Stack = createNativeStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("App.js mounted. Starting onAuthStateChanged listener...");
    
    const fallbackTimer = setTimeout(() => {
      setLoading(false);
      console.log("Fallback timer fired: Loading released.");
    }, 2000);

    let unsubscribe = () => {};
    try {
      if (auth) {
        unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
          clearTimeout(fallbackTimer);
          console.log("Auth state changed! Current user:", currentUser?.email);
          if (currentUser) {
            setUser(currentUser);
            try {
              console.log("Fetching user role from Firestore for UID:", currentUser.uid);
              const userDoc = await getDoc(doc(db, "users", currentUser.uid));
              if (userDoc.exists()) {
                const userRole = userDoc.data().role || 'Manager';
                console.log("Role found:", userRole);
                setRole(userRole);
              } else {
                console.log("No role found. Setting up Manager account in Firestore...");
                try {
                  await setDoc(doc(db, "users", currentUser.uid), {
                    email: currentUser.email,
                    role: 'Manager'
                  });
                } catch (e) {
                  console.error("Error creating user profile:", e);
                }
                setRole('Manager');
              }
            } catch (e) {
              console.error("Firestore Error fetching role:", e);
              setRole('Manager');
            }
          } else {
            console.log("User is logged out.");
            setUser(null);
            setRole(null);
          }
          setLoading(false);
        }, (error) => {
          console.error("onAuthStateChanged error:", error);
          clearTimeout(fallbackTimer);
          setLoading(false);
        });
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.error("Auth listener setup failed:", err);
      clearTimeout(fallbackTimer);
      setLoading(false);
    }

    return () => {
      clearTimeout(fallbackTimer);
      if (typeof unsubscribe === 'function') unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <View style={{flex:1, justifyContent:'center', alignItems:'center', backgroundColor: '#f9f9f9'}}>
        <ActivityIndicator size="large" color="#2196F3" />
        <Text style={{marginTop: 15, color: '#666', fontSize: 16}}>Connecting to Ridan Cloud...</Text>
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <ErrorBoundary>
        <NavigationContainer>
          <Stack.Navigator screenOptions={{ headerShown: false }}>
            {!user ? (
              <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }} />
            ) : role === 'Manager' ? (
              <>
                <Stack.Screen name="Dashboard" component={DashboardScreen} options={{ title: 'Manager Dashboard' }} />
                <Stack.Screen name="VendorBills" component={VendorBillsScreen} options={{ title: 'Vendor Bills & Invoices' }} />
                <Stack.Screen name="AddVendorBill" component={AddVendorBillScreen} options={{ title: 'Vendor Bill Received' }} />
                <Stack.Screen name="Inventory" component={InventoryScreen} options={{ title: 'Main Store Inventory' }} />
                <Stack.Screen name="Action" component={ActionScreen} options={{ title: 'Receive Stock (AI Invoice)' }} />
                <Stack.Screen name="Issue" component={IssueScreen} options={{ title: 'Goods Issue Notes' }} />
                <Stack.Screen name="CreateGoodsIssue" component={CreateGoodsIssueScreen} options={{ title: 'Create Goods Issue Note' }} />
                <Stack.Screen name="ManualEntry" component={ManualEntryScreen} options={{ title: 'Manual Stock Entry' }} />
                <Stack.Screen name="PendingDemands" component={PendingDemandsScreen} options={{ title: 'Pending Demands' }} />
                <Stack.Screen name="Demand" component={DemandScreen} options={{ title: 'Create New Demand' }} />
                <Stack.Screen name="ReportsHub" component={ReportsHubScreen} options={{ title: 'Reports & Intelligence Hub' }} />
                <Stack.Screen name="VendorBillsReport" component={VendorBillsReportScreen} options={{ title: 'Periodic Bills Received' }} />
                <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'Transaction Ledger' }} />
                <Stack.Screen name="MasterData" component={MasterDataScreen} options={{ title: 'Master Data Setup' }} />
                <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
              </>
            ) : (
              <>
                <Stack.Screen name="Demand" component={DemandScreen} options={{ title: 'Create New Demand' }} />
                <Stack.Screen name="History" component={HistoryScreen} options={{ title: 'My Demand History' }} />
              </>
            )}
          </Stack.Navigator>
        </NavigationContainer>
      </ErrorBoundary>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  errorContainer: { flex: 1, padding: 25, justifyContent: 'center', backgroundColor: '#fff' },
  errorTitle: { fontSize: 22, fontWeight: 'bold', color: '#f44336', marginBottom: 15, textAlign: 'center' },
  errorBox: { maxHeight: 200, backgroundColor: '#f5f5f5', padding: 12, borderRadius: 8, marginBottom: 20 },
  errorText: { fontSize: 14, color: '#333', fontFamily: 'monospace' }
});
