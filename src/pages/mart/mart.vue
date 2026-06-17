<template>
	<view class="container">
		<!-- 顶部横幅轮播 -->
		<swiper class="hero-swiper" :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000">
			<swiper-item v-for="(item, i) in banners" :key="i">
				<image :src="item" class="swiper-image" mode="aspectFill"></image>
			</swiper-item>
		</swiper>

		<!-- 双栏卡片 -->
		<view class="dual-banner">
			<image
				src="https://picsum.photos/seed/a3df4889c4154c51b8395337c6625d75/375/375"
				class="banner-card" mode="aspectFill"
			></image>
			<image
				src="https://picsum.photos/seed/f421c2db0d9d4cd19116dc1a450e0bf3/375/375"
				class="banner-card" mode="aspectFill"
			></image>
		</view>

		<!-- 新品推荐 -->
		<view class="section">
			<view class="section-header">
				<view class="header-line"></view>
				<view class="header-content">
					<text class="title-cn">新品推荐</text>
					<text class="title-en">NEW ARRIVALS</text>
				</view>
				<view class="header-line"></view>
			</view>
			<view class="arrivals-grid">
				<image
					src="https://picsum.photos/seed/821f48529dab4a61a8b497e4867b9760/690/300"
					class="arrival-image" mode="aspectFill"
				></image>
				<image
					src="https://picsum.photos/seed/16ae5b0a73ce4abc9dcd4f4c97a1cdd6/690/300"
					class="arrival-image" mode="aspectFill"
				></image>
			</view>
		</view>

		<!-- 猜你喜欢 -->
		<view class="section">
			<view class="section-header">
				<view class="header-line"></view>
				<view class="header-content">
					<text class="title-cn">猜你喜欢</text>
					<text class="title-en">YOU MAY ALSO LIKE</text>
				</view>
				<view class="header-line"></view>
			</view>
			<view class="product-grid">
				<navigator
					class="product-card"
					v-for="(product, index) in mart"
					:key="index"
					open-type="navigate"
					hover-class="none"
					:url="'/pages/mart/detail?id=' + product.id"
				>
					<image :src="product.thumbnail" mode="aspectFill" class="product-image"></image>
					<view class="product-info">
						<text class="product-name">{{ product.name }}</text>
						<text class="product-sales">{{ product.itemSalesVolume }}人已购买</text>
						<view class="product-bottom">
							<text class="product-price">¥{{ (product.salePrice / 100).toFixed(2) }}</text>
							<image
								src="/static/images/common/round_add_normal.png"
								class="add-icon"
								@tap.stop="addToCart(product)"
							></image>
						</view>
					</view>
				</navigator>
			</view>
		</view>

		<!-- 结尾 -->
		<view class="section-footer">
			<view class="footer-line"></view>
			<text class="footer-text">已经到底了，去其他页面逛逛吧</text>
			<view class="footer-line"></view>
		</view>

		<!-- 购物车悬浮栏 -->
		<MartCartBar
			:cart="martCart"
			@add="addItem"
			@minus="removeItem"
			@clear="clearCart"
			@checkout="goCheckout"
		/>
	</view>
</template>

<script>
	import MartCartBar from './components/mart-cart-bar/mart-cart-bar.vue'
	import { mapState, mapActions } from 'pinia'
	import { useAppStore } from '@/store'

	export default {
		components: { MartCartBar },
		data() {
			return {
				mart: [],
				banners: [
					'https://picsum.photos/seed/9af315b070af452ebe64c4dd4cd71b3a/750/400',
					'https://picsum.photos/seed/8ed9b00fcbd444b496c550cf0adb2d4a/750/400',
					'https://picsum.photos/seed/f85179a98f5b4b22b4f24019a6697ee2/750/400',
				],
			}
		},
		computed: {
			...mapState(useAppStore, ['martCart'])
		},
		async onLoad() {
			this.mart = await this.$api('mart')
		},
		methods: {
			...mapActions(useAppStore, ['ADD_TO_MART_CART', 'REMOVE_FROM_MART_CART', 'CLEAR_MART_CART']),
			addToCart(product) {
				this.ADD_TO_MART_CART({
					id: product.id,
					thumbnail: product.thumbnail,
					name: product.name,
					salePrice: product.salePrice,
					number: 1
				})
				uni.showToast({ title: '已加入购物车', icon: 'success' })
			},
			addItem(item) { this.ADD_TO_MART_CART({ ...item, number: 1 }) },
			removeItem(item) { this.REMOVE_FROM_MART_CART(item) },
			clearCart() { this.CLEAR_MART_CART() },
			goCheckout() { uni.navigateTo({ url: '/pages/mart/mart-checkout' }) }
		}
	}
</script>

<style lang="scss">
	page {
		background-color: $bg-color;
	}

	/* ===== 顶部轮播 ===== */
	.hero-swiper {
		height: 400rpx;

		.swiper-image {
			width: 100%;
			height: 100%;
		}
	}

	/* ===== 双栏卡片 ===== */
	.dual-banner {
		display: flex;
		gap: 4rpx;
		background-color: #fff;
		padding: 0 0 4rpx;

		.banner-card {
			flex: 1;
			width: 50%;
			height: 240rpx;
		}
	}

	/* ===== 通用区块 ===== */
	.section {
		padding: 40rpx 30rpx;
		background-color: #fff;
		margin-top: 16rpx;
	}

	/* ===== 区块标题 ===== */
	.section-header {
		display: flex;
		align-items: center;
		justify-content: center;
		margin-bottom: 32rpx;
		gap: 24rpx;

		.header-line {
			flex: 1;
			height: 2rpx;
			background: linear-gradient(
				to right,
				transparent,
				$color-primary,
				transparent
			);
			max-width: 120rpx;
		}

		.header-content {
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		.title-cn {
			font-family: 'wenyue';
			font-size: 44rpx;
			color: $text-color-base;
			line-height: 1.4;
		}

		.title-en {
			font-family: 'neutra';
			font-size: $font-size-sm;
			color: $color-primary;
			letter-spacing: 2rpx;
			margin-top: 4rpx;
		}
	}

	/* ===== 新品推荐 ===== */
	.arrivals-grid {
		display: flex;
		flex-direction: column;
		gap: 16rpx;

		.arrival-image {
			width: 100%;
			height: 260rpx;
			border-radius: $border-radius-lg;
		}
	}

	/* ===== 产品网格 ===== */
	.product-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 20rpx;
	}

	.product-card {
		width: calc(50% - 10rpx);
		background-color: #fff;
		border-radius: $border-radius-lg;
		overflow: hidden;
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
		transition: transform 0.2s;

		&:active {
			transform: scale(0.98);
		}

		.product-image {
			width: 100%;
			height: 335rpx;
			background-color: $bg-color;
		}

		.product-info {
			padding: 20rpx 20rpx 24rpx;
			display: flex;
			flex-direction: column;
			gap: 8rpx;
		}

		.product-name {
			font-size: $font-size-medium;
			color: $text-color-base;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
			line-height: 1.4;
		}

		.product-sales {
			font-size: $font-size-sm;
			color: $text-color-assist;
		}

		.product-bottom {
			display: flex;
			align-items: center;
			justify-content: space-between;
			margin-top: 8rpx;
		}

		.product-price {
			font-size: $font-size-lg;
			color: $color-primary;
			font-weight: 600;
		}

		.add-icon {
			width: 48rpx;
			height: 48rpx;
		}
	}

	/* ===== 页脚 ===== */
	.section-footer {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 20rpx;
		padding: 60rpx 30rpx;
		margin-bottom: 120rpx;
		margin-bottom: calc(120rpx + env(safe-area-inset-bottom, 0));

		.footer-line {
			width: 60rpx;
			height: 2rpx;
			background-color: $border-color;
		}

		.footer-text {
			font-size: $font-size-sm;
			color: $text-color-assist;
		}
	}
</style>
