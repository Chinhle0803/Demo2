import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator
} from 'react-native';
// import { shoeService } from '../server/server';

const AddShoeScreen = ({ navigation }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productCode: '',
    productName: '',
    size: '',
    price: '',
    quantity: '',
    description: '',
    image: 'https://via.placeholder.com/150'
  });

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.productCode || !formData.productName || !formData.size || 
        !formData.price || !formData.quantity) {
      Alert.alert('Lỗi', 'Vui lòng điền đầy đủ thông tin bắt buộc');
      return;
    }

    setLoading(true);
    try {
      const response = await shoeService.createShoe(formData);
      if (response.status === 201) {
        Alert.alert('Thành công', 'Đã thêm sản phẩm mới', [
          { text: 'OK', onPress: () => navigation.goBack() }
        ]);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể thêm sản phẩm');
    } finally {
      setLoading(false);
    }
  };

  return (
  <ScrollView style={styles.container}>
    <Text style={styles.title}>THÊM SẢN PHẨM MỚI</Text>
    <View style={styles.divider} />

    <View style={styles.form}>
      <Text style={styles.label}>Mã sản phẩm *</Text>
      <TextInput
        style={styles.input}
        value={formData.productCode}
        onChangeText={(text) => handleInputChange('productCode', text)}
        placeholder="Nhập mã sản phẩm"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Tên sản phẩm</Text>
      <TextInput
        style={styles.input}
        value={formData.productName}
        onChangeText={(text) => handleInputChange('productName', text)}
        placeholder="Nhập tên sản phẩm"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Chọn size</Text>
      <View style={styles.sizeRow}>
        {sizes.map((s) => (
          <TouchableOpacity
            key={s}
            style={[
              styles.sizeButton,
              formData.size === s && styles.sizeButtonSelected,
            ]}
            onPress={() => handleInputChange('size', s)}
          >
            <Text
              style={[
                styles.sizeText,
                formData.size === s && styles.sizeTextSelected,
              ]}
            >
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Giá (VND)</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={formData.price}
        onChangeText={(text) => handleInputChange('price', text)}
        placeholder="Nhập giá sản phẩm"
        placeholderTextColor="#999"
      />

      <Text style={styles.label}>Số lượng</Text>
      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={formData.quantity}
        onChangeText={(text) => handleInputChange('quantity', text)}
        placeholder="Nhập số lượng"
        placeholderTextColor="#999"
      />

      <TouchableOpacity
        style={[styles.submitButton, loading && styles.submitButtonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.submitButtonText}>THÊM SẢN PHẨM</Text>
        )}
      </TouchableOpacity>
    </View>
  </ScrollView>
);

};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingHorizontal: 18,
    paddingTop: 25,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'left',
    color: '#222',
  },
  divider: {
    height: 2,
    backgroundColor: '#6366f1', // xanh tím nhạt
    width: '100%',
    marginVertical: 10,
    borderRadius: 4,
  },
  form: {
    marginTop: 5,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    padding: 10,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  sizeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 8,
  },
  sizeButton: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 6,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  sizeButtonSelected: {
    backgroundColor: '#2563eb',
    borderColor: '#2563eb',
  },
  sizeText: {
    color: '#333',
    fontSize: 15,
  },
  sizeTextSelected: {
    color: '#fff',
    fontWeight: '600',
  },
  submitButton: {
    backgroundColor: '#16a34a',
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 22,
    alignItems: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.6,
  },
  submitButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});


export default AddShoeScreen