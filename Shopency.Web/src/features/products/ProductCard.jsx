import styled, { css } from "styled-components";
import { Link } from "react-router";
import Models from "../features/models3d/ModelViewer";
import { CartButton } from "./CartButton";

const Card = styled.article`
  display: flex;
  flex-direction: column;
  flex: 0 0 340px;
  width: 340px;
  max-width: 100%;
  border-radius: 20px;
  overflow: hidden;
  min-width: 100px;
  height: 100%;
  font-weight: 400;
  line-height: 35px;
  background-color: #1a2b4d;
  color: #fb85db;
  h3,
  h5 {
    margin: 10px;
    line-height: 1.2;
  }
  @media (max-width: 768px) {
    zoom: 0.42;
  }
`;

const Media = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  height: 300px;
  background-color: #1a2b4d;
  transition: transform 0.5s;
  ${({ $bg }) =>
    $bg &&
    css`
      background: #1a2b4d url(${$bg}) center / cover no-repeat;
      min-height: 250px;

      &::after {
        content: "";
        position: absolute;
        inset: 0 0 -2px 0;
        background: linear-gradient(to top, #1a2b4d 0 4px, transparent 45%);
        pointer-events: none;
      }
    `}

  img {
    position: relative;
    z-index: 1;
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  &:hover {
    transform: scale(1.1);
  }
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 5px;
  margin: 20px;
  text-align: left;
  flex: 1;
  min-width: 0;
`;

const MediaLink = styled(Link)`
  display: block;
  width: 100%;
  height: 100%;

  &:focus-visible {
    outline: 2px solid #f739c5;
    outline-offset: -2px;
  }
`;

const TitleLink = styled(Link)`
  color: inherit;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Description = styled.p`
  margin: 10px;
  font-size: 0.85rem;
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

function ProductCard({
  id,
  name,
  price,
  model = "",
  description,
  image,
  imageAlt,
  media,
  background,
  children,
  ...props
}) {
  let mediaContent = null;
  if (media) mediaContent = media;
  else if (model) mediaContent = <Models model={model} />;
  else if (image) mediaContent = <img src={image} alt={imageAlt ?? name} loading="lazy" />;

  const productUrl = id != null ? `/products/${id}` : null;

  return (
    <Card {...props}>
      {mediaContent && (
        <Media $bg={background}>
          {productUrl ? (
            <MediaLink to={productUrl} aria-label={`View ${name} details`}>
              {mediaContent}
            </MediaLink>
          ) : (
            mediaContent
          )}
        </Media>
      )}
      <Body>
        <h3>{productUrl ? <TitleLink to={productUrl}>{name}</TitleLink> : name}</h3>
        {description && <Description title={description}>{description}</Description>}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          {price && <h5>{price}</h5>}
          <CartButton item={{ name, price, image }} />
        </div>
        {children}
      </Body>
    </Card>
  );
}

export default ProductCard;
