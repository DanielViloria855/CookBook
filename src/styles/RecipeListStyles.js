import { StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF8F0',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: '#888888',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2D2D2D',
    marginTop: 20,
    marginLeft: 16,
  },
  subtitle: {
    fontSize: 14,
    color: '#999999',
    marginLeft: 16,
    marginBottom: 12,
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 20,
  },
});

export default styles;
