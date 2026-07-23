import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme } from '../constants/theme';
import StyledText from '../components/styledtext';
import { ArrowLeft, ChevronDown, ChevronUp, Mail, Phone } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { useState } from 'react';

const faqs = [
  {
    question: "How do I track my order?",
    answer: "You can track your order by going to the 'Orders' tab and clicking on your active order. A real-time timeline will show the current status."
  },
  {
    question: "What are your delivery hours?",
    answer: "We deliver from 8:00 AM to 10:00 PM every day. Orders placed after 10:00 PM will be processed the next morning."
  },
  {
    question: "How do I cancel an order?",
    answer: "You can cancel an order within 5 minutes of placing it by going to the Order Details screen and tapping 'Cancel Order'."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit/debit cards via Paystack, as well as our built-in FeedMe Wallet."
  }
];

export default function SupportScreen() {
  const router = useRouter();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backBtn}>
          <ArrowLeft color={theme.colors.black} size={24} />
        </Pressable>
        <StyledText text="Help & Support" size={16} family="Proxima Nova Alt Bold" colors={theme.colors.black} />
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <StyledText text="Frequently Asked Questions" size={16} family="Proxima Nova Alt Bold" align="left" colors={theme.colors.black} />
        <View style={{ height: 16 }} />

        {/* FAQs */}
        <View style={styles.faqContainer}>
          {faqs.map((faq, index) => (
            <View key={index} style={styles.faqCard}>
              <Pressable 
                style={styles.faqHeader} 
                onPress={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <View style={{ flex: 1, paddingRight: 16 }}>
                  <StyledText text={faq.question} size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
                </View>
                {expandedIndex === index ? (
                  <ChevronUp color={theme.colors.gray} size={20} />
                ) : (
                  <ChevronDown color={theme.colors.gray} size={20} />
                )}
              </Pressable>
              
              {expandedIndex === index && (
                <View style={styles.faqBody}>
                  <StyledText text={faq.answer} size={12} colors={theme.colors.gray} align="left" lineHeight={20} />
                </View>
              )}
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
        
        {/* Contact Support */}
        <StyledText text="Contact Us" size={16} family="Proxima Nova Alt Bold" align="left" colors={theme.colors.black} />
        <View style={{ height: 16 }} />

        <View style={styles.contactCard}>
          <View style={styles.contactRow}>
            <View style={styles.iconBox}>
              <Mail color={theme.colors.green} size={20} />
            </View>
            <View>
              <StyledText text="Email Support" size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
              <StyledText text="support@feedme.com" size={12} colors={theme.colors.gray} align="left" />
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.contactRow}>
            <View style={styles.iconBox}>
              <Phone color={theme.colors.green} size={20} />
            </View>
            <View>
              <StyledText text="Phone Support" size={14} family="Montserrat_600SemiBold" colors={theme.colors.black} align="left" />
              <StyledText text="+1 (800) 123-4567" size={12} colors={theme.colors.gray} align="left" />
            </View>
          </View>
        </View>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.lightwhite },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: theme.colors.white,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  backBtn: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: theme.colors.lightwhite,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  faqContainer: {
    gap: 12,
  },
  faqCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    overflow: 'hidden',
  },
  faqHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },
  faqBody: {
    padding: 16,
    paddingTop: 0,
  },
  contactCard: {
    backgroundColor: theme.colors.white,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: theme.colors.border,
    padding: 16,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.lightwhite,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: theme.colors.lightwhite,
    marginVertical: 16,
  }
});
