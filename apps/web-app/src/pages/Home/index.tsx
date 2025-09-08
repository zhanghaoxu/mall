import React, { useEffect, useState } from 'react';
import { Card, Row, Col, Carousel, Typography, Button, Space } from 'antd';
import { ShoppingCartOutlined, HeartOutlined } from '@ant-design/icons';
import { history } from '@umijs/max';
import { Product } from '@mall/shared-types';
import styles from './index.less';

const { Title, Text } = Typography;

const Home: React.FC = () => {
  const [hotProducts, setHotProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const handleProductClick = (productId: string) => {
    history.push(`/products/${productId}`);
  };

  const renderProductCard = (product: Product) => (
    <Card
      key={product.id}
      hoverable
      cover={
        <img
          alt={product.name}
          src={product.images?.[0] || '/placeholder.jpg'}
          style={{ height: 200, objectFit: 'cover' }}
        />
      }
      actions={[
        <Button type="text" icon={<HeartOutlined />} />,
        <Button type="text" icon={<ShoppingCartOutlined />} />,
      ]}
      onClick={() => handleProductClick(product.id)}
    >
      <Card.Meta
        title={
          <Text ellipsis style={{ fontSize: 14 }}>
            {product.name}
          </Text>
        }
        description={
          <Space direction="vertical" size={4}>
            <Text type="danger" strong style={{ fontSize: 16 }}>
              ¥{product.price}
            </Text>
            <Text type="secondary" style={{ fontSize: 12 }}>
              已售 {product.sales}
            </Text>
          </Space>
        }
      />
    </Card>
  );

  const carouselImages = [
    'https://via.placeholder.com/1200x400/ff6b6b/ffffff?text=Banner+1',
    'https://via.placeholder.com/1200x400/4ecdc4/ffffff?text=Banner+2',
    'https://via.placeholder.com/1200x400/45b7d1/ffffff?text=Banner+3',
  ];

  // 模拟数据
  const mockProducts: Product[] = [
    {
      id: '1',
      name: '苹果iPhone 15 Pro',
      price: 7999,
      originalPrice: 8999,
      images: ['https://via.placeholder.com/300x300'],
      sales: 1234,
      rating: 4.8,
      reviewCount: 567,
      stock: 100,
      categoryId: '1',
      status: 'active' as any,
      isHot: true,
      isNew: false,
      isRecommend: true,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    // 可以添加更多模拟数据
  ];

  return (
    <div style={{ padding: '20px' }}>
      {/* 轮播图 */}
      <Carousel autoplay style={{ marginBottom: '40px' }}>
        {carouselImages.map((src, index) => (
          <div key={index}>
            <img 
              src={src} 
              alt={`Banner ${index + 1}`} 
              style={{ width: '100%', height: '400px', objectFit: 'cover' }}
            />
          </div>
        ))}
      </Carousel>

      {/* 热门商品 */}
      <div style={{ marginBottom: '40px' }}>
        <Title level={3}>🔥 热门商品</Title>
        <Row gutter={[16, 16]}>
          {mockProducts.map((product) => (
            <Col xs={12} sm={8} md={6} lg={6} xl={3} key={product.id}>
              {renderProductCard(product)}
            </Col>
          ))}
        </Row>
      </div>
    </div>
  );
};

export default Home;