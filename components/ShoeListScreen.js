import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Alert, RefreshControl } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { shoeService } from './shoeService';

const ShoeListScreen = ({ navigation }) => {
  const [shoes, setShoes] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Hàm tải danh sách
  const fetchShoes = async () => {
    try {
      const response = await shoeService.getAllShoes();
      if (response.status === 200) {
        setShoes(response.data);
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể tải danh sách sản phẩm');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchShoes();
    }, [])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchShoes();
    setRefreshing(false);
  };

  const handleDeleteShoe = async (id, productName) => {
    Alert.alert(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa "${productName}"?`,
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: async () => {
            try {
              const response = await shoeService.deleteShoe(id);
              if (response.status === 200) {
                Alert.alert('Thành công', 'Đã xóa sản phẩm');
                fetchShoes();
              }
            } catch (error) {
              Alert.alert('Lỗi', 'Không thể xóa sản phẩm');
            }
          },
        },
      ]
    );
  };

  const renderShoeItem = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.sizeBadge}>
        <Text style={styles.sizeText}>Size: {item.size}</Text>
      </View>

      <Text style={styles.code}>{item.productCode}</Text>
      <Text style={styles.name}>{item.productName}</Text>
      <Text style={styles.price}>{Number(item.price).toLocaleString('vi-VN')} đ</Text>

      <View style={styles.bottomRow}>
        <Text style={styles.quantity}>Số lượng: {item.quantity}</Text>
        <View style={styles.btnRow}>
          <TouchableOpacity
            style={styles.btnEdit}
            onPress={() => navigation.navigate('EditShoe', { shoe: item })}
          >
            <Text style={styles.btnText}>Sửa</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btnDelete}
            onPress={() => handleDeleteShoe(item.id, item.productName)}
          >
            <Text style={styles.btnText}>Xóa</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>QUẢN LÝ GIÀY</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => navigation.navigate('AddShoe')}
        >
          <Text style={styles.addButtonText}>+ Thêm mới</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={shoes}
        renderItem={renderShoeItem}
        keyExtractor={(item) => item._id || item.id}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />
    </View>
  );
};


const styles = StyleSheet.create({
   title: {
     fontSize: 30,
     textAlign: 'center',
     marginBottom: 10
   },
   addButton: {
     backgroundColor: '#16a34a',
     borderRadius: 10,
     alignItems: 'center'

   },
   card: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 14,
    marginVertical: 8,
    marginHorizontal: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 3,
    elevation: 2,
    position: 'relative',
  },
  code: {
    color: '#1e40af',
    fontWeight: '700',
    fontSize: 14,
    marginBottom: 4,
  },
  name: {
    fontSize: 15,
    color: '#333',
    marginBottom: 6,
  },
  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#16a34a',
    marginBottom: 10,
  },
  sizeBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#e5e7eb',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  sizeText: {
    fontSize: 12,
    color: '#374151',
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  quantity: {
    color: '#555',
    fontSize: 13,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 8,
  },
  btnEdit: {
    backgroundColor: '#facc15',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  btnDelete: {
    backgroundColor: '#dc2626',
    borderRadius: 6,
    paddingVertical: 6,
    paddingHorizontal: 14,
  },
  btnText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 13,
  },
})

export default ShoeListScreen