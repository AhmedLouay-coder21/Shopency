import { Link, useParams } from "react-router";
import styled from "styled-components";
import { useProduct } from "../features/products/useProduct";
import { modelComponents } from "../features/home/HomePageCards";
import Models from "../features/models3d/ModelViewer";
import { CartButton } from "../features/cart/CartButton";

const DetailPage = styled.div`
  position: relative;
  width: 100%;
  min-height: 100vh;
  box-sizing: border-box;
  margin-top: calc(0px - var(--navbar-height));
  padding: calc(var(--navbar-height) + clamp(20px, 5vh, 56px)) clamp(20px, 6vw, 120px)
    clamp(32px, 6vh, 72px);
  color: white;
  background:
    linear-gradient(
      to right,
      rgba(28, 18, 76, 0.88) 0%,
      rgba(28, 18, 76, 0.55) 42%,
      rgba(28, 18, 76, 0.12) 72%,
      rgba(28, 18, 76, 0.04) 100%
    ),
    url(${(p) => p.$bg}) center / cover no-repeat;

  @media (max-width: 768px) {
    background:
      linear-gradient(
        to bottom,
        rgba(28, 18, 76, 0.25) 0%,
        rgba(28, 18, 76, 0.08) 34%,
        #221452 58%,
        #221452 100%
      ),
      url(${(p) => p.$bg}) center top / cover no-repeat;
  }
`;

const BackLink = styled(Link)`
  display: inline-block;
  margin-bottom: clamp(20px, 4vh, 40px);
  color: white;
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Layout = styled.div`
  display: grid;
  grid-template-columns: minmax(300px, 42%) 1fr;
  grid-template-areas: "text media";
  gap: clamp(24px, 4vw, 64px);
  align-items: center;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    grid-template-areas:
      "media"
      "text";
  }
`;

const TextColumn = styled.div`
  grid-area: text;
  max-width: 34rem;
`;

const Media = styled.div`
  grid-area: media;
  height: min(560px, 62vh);
  min-height: 320px;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
    filter: drop-shadow(0 18px 14px rgba(80, 30, 60, 0.4));
  }

  @media (max-width: 768px) {
    height: 300px;
    min-height: 240px;
  }
`;

const Name = styled.h1`
  margin: 0 0 1rem;
  font-size: clamp(2.25rem, 4.5vw, 4rem);
  font-weight: 700;
  line-height: 1.02;
  letter-spacing: -0.02em;
  text-wrap: balance;
`;

const Price = styled.p`
  margin: 0 0 1.25rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #f739c5;
  text-shadow:
    0 0 6px #f739c5,
    0 0 14px rgba(247, 57, 197, 0.7);
`;

const Description = styled.p`
  margin: 0 0 2rem;
  max-width: 28rem;
  color: #ece6f8;
  font-size: 1rem;
  line-height: 1.6;
  text-shadow: 0 1px 12px rgba(28, 18, 76, 0.6);
`;

const DetailCartButton = styled(CartButton)`
  && {
    width: 100%;
    max-width: 420px;
    padding: 0.85rem 1.6rem;
    font-weight: 700;
    color: #23123d;
    background: white;
    border-color: white;

    svg {
      color: #23123d !important;
    }

    &:hover {
      background: #ffd9f3;
      border-color: #ffd9f3;
    }

    @media (min-width: 769px) {
      width: auto;
      min-width: 200px;
    }
  }
`;

function ProductDetail() {
  const { productId } = useParams();
  const { product, error, notFound, isLoading } = useProduct(productId);

  if (isLoading) {
    return (
      <DetailPage $bg="/HomePage.png">
        <p role="status">Loading product...</p>
      </DetailPage>
    );
  }

  if (notFound) {
    return (
      <DetailPage $bg="/HomePage.png">
        <BackLink to="/products">&larr; Back to products</BackLink>
        <Name>Product not found</Name>
        <Description>The product you are looking for does not exist.</Description>
      </DetailPage>
    );
  }

  if (error || !product) {
    return (
      <DetailPage $bg="/HomePage.png">
        <BackLink to="/products">&larr; Back to products</BackLink>
        <p role="alert">{error ?? "Product could not be loaded."}</p>
      </DetailPage>
    );
  }

  const Model = modelComponents[product.modelKey];
  const price = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: product.currencyCode,
  }).format(product.price);

  return (
    <DetailPage $bg={product.backgroundUrl}>
      <BackLink to="/products">&larr; Back to products</BackLink>
      <Layout>
        <TextColumn>
          <Name>{product.name}</Name>
          <Price>{price}</Price>
          <Description>{product.description}</Description>
          <DetailCartButton item={{ name: product.name, price, image: product.imageUrl }} />
        </TextColumn>
        <Media>
          {Model ? <Models model={Model} /> : <img src={product.imageUrl} alt={product.name} />}
        </Media>
      </Layout>
    </DetailPage>
  );
}

export default ProductDetail;
