import React, { useState } from 'react';
import {
    Dimensions,
    FlatList,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

const { width } = Dimensions.get('window');

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [workouts, setWorkouts] = useState([
    { id: 1, name: 'Morning Run', time: '06:00 AM', duration: '30 min', calories: 300, icon: '🏃‍♂️' },
    { id: 2, name: 'Weight Training', time: '04:00 PM', duration: '45 min', calories: 450, icon: '🏋️‍♂️' },
    { id: 3, name: 'Yoga Session', time: '08:00 AM', duration: '60 min', calories: 250, icon: '🧘‍♀️' },
    { id: 4, name: 'Swimming', time: '07:00 PM', duration: '40 min', calories: 400, icon: '🏊‍♂️' },
  ]);

  const [nutrition, setNutrition] = useState([
    { id: 1, meal: 'Breakfast', calories: 450, protein: '25g', carbs: '50g' },
    { id: 2, meal: 'Lunch', calories: 650, protein: '35g', carbs: '70g' },
    { id: 3, meal: 'Dinner', calories: 550, protein: '30g', carbs: '45g' },
  ]);

  const renderWorkoutItem = ({ item }: any) => (
    <View style={styles.workoutCard}>
      <View style={styles.workoutHeader}>
        <Text style={styles.workoutIcon}>{item.icon}</Text>
        <View>
          <Text style={styles.workoutName}>{item.name}</Text>
          <Text style={styles.workoutTime}>{item.time}</Text>
        </View>
      </View>
      <View style={styles.workoutStats}>
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{item.duration}</Text>
          <Text style={styles.statLabel}>Duration</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Text style={styles.statValue}>{item.calories}</Text>
          <Text style={styles.statLabel}>Calories</Text>
        </View>
      </View>
    </View>
  );

  const renderNutritionItem = ({ item }: any) => (
    <View style={styles.nutritionCard}>
      <Text style={styles.mealName}>{item.meal}</Text>
      <View style={styles.nutritionDetails}>
        <View style={styles.nutrient}>
          <Text style={styles.nutrientValue}>{item.calories}</Text>
          <Text style={styles.nutrientLabel}>Calories</Text>
        </View>
        <View style={styles.nutrient}>
          <Text style={styles.nutrientValue}>{item.protein}</Text>
          <Text style={styles.nutrientLabel}>Protein</Text>
        </View>
        <View style={styles.nutrient}>
          <Text style={styles.nutrientValue}>{item.carbs}</Text>
          <Text style={styles.nutrientLabel}>Carbs</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      
      {/* HEADER */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Nazilah! 👋</Text>
          <Text style={styles.date}>Thursday, February 6, 2026</Text>
        </View>
        <TouchableOpacity style={styles.profileButton}>
          <Text style={styles.profileIcon}>👤</Text>
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* STATS SUMMARY */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>1,250</Text>
            <Text style={styles.statTitle}>Calories Burned</Text>
            <Text style={styles.statChange}>+12% from yesterday</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>8,542</Text>
            <Text style={styles.statTitle}>Steps</Text>
            <Text style={styles.statChange}>Goal: 10,000 steps</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>7h 30m</Text>
            <Text style={styles.statTitle}>Sleep</Text>
            <Text style={styles.statChange}>Quality: 85%</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>72 kg</Text>
            <Text style={styles.statTitle}>Weight</Text>
            <Text style={styles.statChange}>-2kg this month</Text>
          </View>
        </View>

        {/* TODAY'S WORKOUTS */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today's Workouts</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See All →</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={workouts}
            renderItem={renderWorkoutItem}
            keyExtractor={item => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.workoutList}
          />
        </View>

        {/* NUTRITION TRACKING */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nutrition Today</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>Add Meal +</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            data={nutrition}
            renderItem={renderNutritionItem}
            keyExtractor={item => item.id.toString()}
            style={styles.nutritionList}
          />
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.actionsGrid}>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>▶️</Text>
              <Text style={styles.actionText}>Start Workout</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📝</Text>
              <Text style={styles.actionText}>Log Meal</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>📊</Text>
              <Text style={styles.actionText}>View Progress</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <Text style={styles.actionIcon}>👥</Text>
              <Text style={styles.actionText}>Community</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* WATER INTAKE */}
        <View style={styles.waterSection}>
          <Text style={styles.sectionTitle}>💧 Water Intake</Text>
          <View style={styles.waterContainer}>
            {[1, 2, 3, 4, 5, 6, 7, 8].map((glass) => (
              <View key={glass} style={[
                styles.waterGlass,
                glass <= 6 ? styles.waterFilled : styles.waterEmpty
              ]}>
                <Text style={styles.glassText}>{glass}</Text>
              </View>
            ))}
          </View>
          <Text style={styles.waterText}>6/8 glasses (1.5L)</Text>
        </View>
      </ScrollView>

      {/* BOTTOM NAVIGATION */}
      <View style={styles.bottomNav}>
        {['🏠', '📊', '🎯', '👤'].map((icon, index) => (
          <TouchableOpacity 
            key={index}
            style={[
              styles.navItem,
              activeTab === ['home', 'stats', 'goals', 'profile'][index] && styles.navItemActive
            ]}
            onPress={() => setActiveTab(['home', 'stats', 'goals', 'profile'][index])}
          >
            <Text style={styles.navIcon}>{icon}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  greeting: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  date: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileIcon: {
    fontSize: 20,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 15,
    justifyContent: 'space-between',
  },
  statCard: {
    width: (width - 40) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statNumber: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 5,
  },
  statTitle: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 5,
  },
  statChange: {
    fontSize: 12,
    color: '#10b981',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  seeAll: {
    fontSize: 14,
    color: '#3b82f6',
    fontWeight: '500',
  },
  workoutList: {
    marginLeft: -5,
  },
  workoutCard: {
    width: 280,
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 20,
    marginRight: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  workoutHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  workoutIcon: {
    fontSize: 32,
    marginRight: 12,
  },
  workoutName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 2,
  },
  workoutTime: {
    fontSize: 14,
    color: '#64748b',
  },
  workoutStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f8fafc',
    borderRadius: 10,
    padding: 12,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: '#e2e8f0',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  nutritionList: {
    marginTop: 5,
  },
  nutritionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 18,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  mealName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 12,
  },
  nutritionDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nutrient: {
    alignItems: 'center',
  },
  nutrientValue: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3b82f6',
    marginBottom: 4,
  },
  nutrientLabel: {
    fontSize: 12,
    color: '#64748b',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  actionButton: {
    width: (width - 50) / 2,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 20,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  actionIcon: {
    fontSize: 28,
    marginBottom: 8,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1e293b',
  },
  waterSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  waterContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    marginBottom: 10,
  },
  waterGlass: {
    width: 40,
    height: 60,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  waterFilled: {
    backgroundColor: '#3b82f6',
  },
  waterEmpty: {
    backgroundColor: '#e2e8f0',
  },
  glassText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  waterText: {
    fontSize: 14,
    color: '#64748b',
    textAlign: 'center',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingVertical: 10,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navItemActive: {
    borderTopWidth: 2,
    borderTopColor: '#3b82f6',
  },
  navIcon: {
    fontSize: 22,
  },
});