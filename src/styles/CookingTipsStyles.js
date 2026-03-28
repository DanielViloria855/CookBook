import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
  },
  loadingText: {
    fontSize: 15,
    color: '#888888',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 14,
    color: '#999999',
    marginBottom: 30,
    marginTop: 4,
  },
  tipCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    minHeight: 180,
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 6,
  },
  tipLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E85D04',
    marginBottom: 14,
  },
  tipText: {
    fontSize: 17,
    color: '#333333',
    lineHeight: 26,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#DDDDDD',
  },
  dotActive: {
    backgroundColor: '#E85D04',
    width: 20,
    borderRadius: 4,
  },
  nextButton: {
    backgroundColor: '#E85D04',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 32,
  },
  nextButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  autoText: {
    textAlign: 'center',
    fontSize: 12,
    color: '#AAAAAA',
    marginTop: 14,
  },
});

export default styles;
