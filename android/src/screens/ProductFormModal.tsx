import React, { useEffect, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Product } from '../types/Product';
import { SafeAreaView } from 'react-native-safe-area-context';

export interface ProductFormValues {
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  quantity: number;
}

interface ProductFormModalProps {
  visible: boolean;
  initialProduct?: Product | null; 
  onClose: () => void;
  onSubmit: (
    values: ProductFormValues,
    editingProduct?: Product | null,
  ) => Promise<void> | void;
}

const CATEGORIES = ['Electronics', 'Home','Sports','Travel','Books', 'Fashion'];

const ProductFormModal: React.FC<ProductFormModalProps> = ({
  visible,
  initialProduct,
  onClose,
  onSubmit,
}) => {
  const [name, setName] = useState('');
  const [priceText, setPriceText] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [imageUrl, setImageUrl] = useState('');
  const [quantityText, setQuantityText] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isEditing = Boolean(initialProduct);

  useEffect(() => {
    if (visible) {
      setErrorMessage(null);
      if (initialProduct) {
        setName(initialProduct.name ?? '');
        setCategory(initialProduct.category || 'Electronics');
        setPriceText(String(initialProduct.price ?? ''));
        setQuantityText(String(initialProduct.stock ?? ''));
        setImageUrl(initialProduct.imageUrl ?? '');
      } else {
        setName('');
        setPriceText('');
        setCategory('Electronics');
        setImageUrl('');
        setQuantityText('');
      }
    }
  }, [visible, initialProduct]);

  const validateForm = (): ProductFormValues | null => {
    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const trimmedImageUrl = imageUrl.trim();
    const parsedPrice = Number(priceText.trim());
    const parsedQuantity = Number(quantityText.trim());

    if (!trimmedName) {
      setErrorMessage('Product Name Not Empty.');
      return null;
    }

    if (!trimmedCategory) {
      setErrorMessage('Category not empty.');
      return null;
    }

    if (!trimmedImageUrl) {
      setErrorMessage('Image URL not empty.');
      return null;
    }

    if (
      priceText.trim() === '' ||
      !Number.isFinite(parsedPrice) ||
      parsedPrice <= 0
    ) {
      setErrorMessage('Price my=ust higher 0.');
      return null;
    }

    if (
      quantityText.trim() === '' ||
      !Number.isInteger(parsedQuantity) ||
      parsedQuantity < 0
    ) {
      setErrorMessage(
        'The number must higher or equal 0 .',
      );
      return null;
    }

    setErrorMessage(null);
    return {
      name: trimmedName,
      price: parsedPrice,
      category: trimmedCategory,
      imageUrl: trimmedImageUrl,
      quantity: parsedQuantity,
    };
  };

  const handleSave = async () => {
    const validValues = validateForm();
    if (!validValues) return;

    try {
      setIsSubmitting(true);
      await onSubmit(validValues, initialProduct);
      onClose();
    } catch (err) {
      setErrorMessage('Error Saving. Try again.');
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView>
      <Modal
        visible={visible}
        animationType="slide"
        transparent
        onRequestClose={onClose}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.backdrop}
        >
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {isEditing ? 'Edit Product' : 'Add new product'}
            </Text>

            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
              {errorMessage ? (
                <View style={styles.errorBox}>
                  <Text style={styles.errorText}>{errorMessage}</Text>
                </View>
              ) : null}

              <Text style={styles.label}>Product Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Example: iPhone 16"
                placeholderTextColor="#9CA3AF"
                value={name}
                onChangeText={setName}
              />

              <Text style={styles.label}>Price (VNĐ) *</Text>
              <TextInput
                style={styles.input}
                placeholder="Example: 25000000"
                placeholderTextColor="#9CA3AF"
                keyboardType="numeric"
                value={priceText}
                onChangeText={setPriceText}
              />

              <Text style={styles.label}>Category *</Text>
              <View style={styles.categoryRow}>
                {CATEGORIES.map(cat => {
                  const active = category === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      style={[
                        styles.categoryChip,
                        active && styles.categoryChipActive,
                      ]}
                      onPress={() => setCategory(cat)}
                    >
                      <Text
                        style={[
                          styles.categoryText,
                          active && styles.categoryTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              <Text style={styles.label}>Quantity *</Text>
              <TextInput
                style={styles.input}
                placeholder="Example: 10"
                placeholderTextColor="#9CA3AF"
                keyboardType="number-pad"
                value={quantityText}
                onChangeText={setQuantityText}
              />

              <Text style={styles.label}>Image URL *</Text>
            </ScrollView>

            <View style={styles.footerRow}>
              <TouchableOpacity
                style={[styles.btn, styles.cancelBtn]}
                onPress={onClose}
                disabled={isSubmitting}
              >
                <Text style={styles.cancelBtnText}>Hủy</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.btn,
                  styles.submitBtn,
                  isSubmitting && styles.disabledBtn,
                ]}
                onPress={handleSave}
                disabled={isSubmitting}
              >
                <Text style={styles.submitBtnText}>
                  {isSubmitting
                    ? 'Đang lưu...'
                    : isEditing
                    ? 'Cập nhật'
                    : 'Lưu'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.45)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '88%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 14,
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
    borderColor: '#FCA5A5',
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
  },
  errorText: {
    color: '#B91C1C',
    fontSize: 13,
    fontWeight: '500',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 6,
    marginTop: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#111827',
    backgroundColor: '#F9FAFB',
    marginBottom: 10,
  },
  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 10,
  },
  categoryChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E5E7EB',
  },
  categoryChipActive: {
    backgroundColor: '#2563EB',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#374151',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  btn: {
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 10,
  },
  cancelBtn: {
    backgroundColor: '#E5E7EB',
  },
  cancelBtnText: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 14,
  },
  submitBtn: {
    backgroundColor: '#2563EB',
  },
  submitBtnText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 14,
  },
  disabledBtn: {
    opacity: 0.6,
  },
});

export default ProductFormModal;
