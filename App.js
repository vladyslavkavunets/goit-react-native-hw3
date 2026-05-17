import React from "react";
import { SafeAreaView, ScrollView, StyleSheet, View } from "react-native";
import { COLORS } from "./src/constants/theme";
import { Header } from "./src/components/Header";
import { SearchBar } from "./src/components/SearchBar";
import { CategoryList } from "./src/components/CategoryList";
import { CourseCard } from "./src/components/CourseCard";
import { CustomButton } from "./src/components/CustomButton";
import { TabBar } from "./src/components/TabBar";

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <Header userName="Влад Кавунець" />
      <SearchBar placeholder="Яку навичку опануємо сьогодні?" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <CategoryList />

        <View style={styles.cardContainer}>
          <CourseCard
            title="Англійська для IT"
            price="$9.99 / міс"
            description="21-денний челендж допоможе опанувати базову технічну термінологію всього за 10 хвилин на день."
            imageUrl="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          />
        </View>

        <View style={styles.buttonPadding}>
          <CustomButton title="Оформити замовлення" onPress={() => {}} />
        </View>
      </ScrollView>

      <TabBar />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContainer: {
    paddingBottom: 20,
  },
  cardContainer: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
  buttonPadding: {
    paddingHorizontal: 16,
    marginTop: 10,
  },
});
