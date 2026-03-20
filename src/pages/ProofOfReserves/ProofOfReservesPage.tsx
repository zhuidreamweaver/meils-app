import React from 'react';
import {
  Layout,
  Menu,
  Button,
  Input,
  Typography,
  Card,
  Row,
  Col,
  Statistic,
  Collapse,
  Select,
  Drawer,
  Space,
  Grid
} from 'antd';
import {
  MenuOutlined,
  SearchOutlined,
  CustomerServiceOutlined,
  SunOutlined,
  MoonOutlined
} from '@ant-design/icons';
import { useColorMode } from '../../theme/ColorModeContext';
import './por-page.css';

const { Header, Content, Footer } = Layout;

const FOOTER_COLUMNS: { title: string; links: string[] }[] = [
  {
    title: '公司',
    links: ['關於我們', '公告中心', '職缺', '媒體工具包', '聯絡我們']
  },
  {
    title: '市場',
    links: ['行情', '現貨', '合約', '排行榜']
  },
  {
    title: '交易',
    links: ['現貨交易', '合約交易', '跟單', 'API']
  },
  {
    title: '支援',
    links: ['幫助中心', '提交工單', '費率說明', '法規遵循']
  },
  {
    title: '工具',
    links: ['儲備證明', '驗證工具', '下載 App']
  }
];

const FAQ_ITEMS = [
  {
    key: '1',
    label: '什麼是儲備證明（PoR）？',
    children:
      '儲備證明用於說明平台在鏈上持有的資產足以覆蓋用戶帳面餘額，並可透過默克爾樹等密碼學方式供用戶抽查驗證。'
  },
  {
    key: '2',
    label: '儲備金率如何計算？',
    children:
      '儲備金率通常以「平台托管資產 ÷ 用戶帳面負債」表示；當比率 ≥ 100% 時，代表托管資產不少於用戶應得權益。'
  },
  {
    key: '3',
    label: '多久更新一次數據？',
    children:
      '快照時間會在頁面頂部標示；具體更新頻率依平台風控與審計流程而定，請以官方公告為準。'
  },
  {
    key: '4',
    label: '如何驗證我的資產是否入樹？',
    children:
      '您可使用平台提供的驗證工具，輸入相關憑證或哈希片段，比對默克爾路徑是否與公布的根哈希一致。'
  }
];

const SAMPLE_MERKLE_ROOT =
  '0x8f4e2c1a9b7d6e5f3c2a1908d7c6b5a4938271605f4e3d2c1b0a978695847362514233241506172839405162738495061728394';

export function ProofOfReservesPage() {
  const { colorMode, toggleColorMode } = useColorMode();
  const screens = Grid.useBreakpoint();
  const isMobile = screens.md !== true;
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const themeClass = colorMode === 'dark' ? 'por-page--dark' : 'por-page--light';

  const navMenuItems = [
    { key: 'market', label: '行情' },
    { key: 'trade', label: '交易' },
    { key: 'derivatives', label: '合約' },
    { key: 'earn', label: '理財' },
    { key: 'more', label: '更多' }
  ];

  return (
    <Layout className={`por-page ${themeClass}`}>
      <Header className='por-header'>
        <div className='por-center por-header-inner'>
          <Typography.Text className='por-logo'>Bitunix</Typography.Text>

          {isMobile === true ? (
            <Button
              type='text'
              icon={<MenuOutlined />}
              aria-label='開啟選單'
              onClick={() => setDrawerOpen(true)}
              className='por-btn-text por-menu-toggle'
            />
          ) : null}

          {isMobile === false ? (
            <Menu
              mode='horizontal'
              items={navMenuItems}
              defaultSelectedKeys={['market']}
              className='por-nav-desktop'
              selectable
            />
          ) : null}

          <div className='por-header-actions'>
            {isMobile === false ? (
              <Input
                className='por-search'
                placeholder='搜尋'
                prefix={<SearchOutlined className='por-icon-muted' />}
                allowClear
              />
            ) : null}
            <Button
              type='text'
              className='por-btn-text'
              aria-label={colorMode === 'dark' ? '切換為亮色' : '切換為暗色'}
              onClick={toggleColorMode}
              icon={colorMode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
            />
            <Button type='text' className='por-btn-text'>
              登入
            </Button>
            <Button type='primary' className='por-btn-signup'>
              註冊
            </Button>
          </div>
        </div>

        {isMobile === true ? (
          <div className='por-center por-mobile-search-wrap'>
            <Input
              className='por-search'
              placeholder='搜尋'
              prefix={<SearchOutlined className='por-icon-muted' />}
              allowClear
            />
          </div>
        ) : null}
      </Header>

      <Drawer
        title='選單'
        placement='left'
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        className='por-drawer'
        styles={{ body: { padding: 0 } }}
      >
        <Menu
          mode='vertical'
          items={navMenuItems}
          defaultSelectedKeys={['market']}
          onClick={() => setDrawerOpen(false)}
        />
      </Drawer>

      <Content>
        <section className='por-hero'>
          <div className='por-center por-hero-inner'>
            <Typography.Title level={1} className='por-hero-title'>
              資產儲備證明
            </Typography.Title>
            <p className='por-hero-desc'>
              我們堅持 1:1 儲備原則：平台托管的每一種數位資產，均有對應的鏈上儲備支撐。以下為最新快照與公開驗證入口。
            </p>
            <Button type='primary' size='large' className='por-hero-cta'>
              我的資產概覽
            </Button>
          </div>
        </section>

        <section className='por-section por-center'>
          <div className='por-section-head'>
            <Typography.Title level={2} className='por-section-title'>
              最新儲備金率
            </Typography.Title>
            <div className='por-section-meta'>
              <span>快照時間：2026-03-20 10:00 (UTC+8)</span>
              <Select
                defaultValue='utc8'
                options={[
                  { value: 'utc8', label: 'UTC+8' },
                  { value: 'utc0', label: 'UTC+0' }
                ]}
                size='small'
                className='por-tz-select'
              />
            </div>
          </div>
          <p className='por-section-desc'>
            儲備金率 = 平台托管資產 ÷ 用戶帳面負債。數值僅供說明展示，實際以平台審計與公告為準。
          </p>

          <Row gutter={[24, 24]}>
            <Col xs={24} md={8}>
              <Card className='por-stat-card' hoverable>
                <div className='por-stat-card-inner'>
                  <div>
                    <p className='por-stat-label'>BTC 儲備金率</p>
                    <Statistic value={109} suffix='%' className='por-stat-value' />
                  </div>
                  <div className='por-coin-icon' aria-hidden>
                    BTC
                  </div>
                </div>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className='por-stat-card' hoverable>
                <div className='por-stat-card-inner'>
                  <div>
                    <p className='por-stat-label'>ETH 儲備金率</p>
                    <Statistic value={100} suffix='%' className='por-stat-value' />
                  </div>
                  <div className='por-coin-icon' aria-hidden>
                    ETH
                  </div>
                </div>
              </Card>
            </Col>
            <Col xs={24} md={8}>
              <Card className='por-stat-card' hoverable>
                <div className='por-stat-card-inner'>
                  <div>
                    <p className='por-stat-label'>USDT 儲備金率</p>
                    <Statistic value={100} suffix='%' className='por-stat-value' />
                  </div>
                  <div className='por-coin-icon' aria-hidden>
                    USDT
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </section>

        <section className='por-section por-center'>
          <Row gutter={[24, 24]}>
            <Col xs={24} lg={12}>
              <Card className='por-info-card' bordered={false}>
                <div className='por-card-visual por-card-visual--tree' />
                <Typography.Title level={3} className='por-card-title'>
                  默克爾根哈希
                </Typography.Title>
                <p className='por-card-desc'>
                  根哈希由所有用戶資產摘要聚合而成，任何單筆餘額變動都會改變根哈希，可用於公開對账與抽查。
                </p>
                <Typography.Link className='por-link-brand' href='#'>
                  了解更多
                </Typography.Link>
                <div className='por-hash-box'>{SAMPLE_MERKLE_ROOT}</div>
              </Card>
            </Col>
            <Col xs={24} lg={12}>
              <Card className='por-info-card' bordered={false}>
                <div className='por-card-visual por-card-visual--verify' />
                <Typography.Title level={3} className='por-card-title'>
                  驗證我的資產
                </Typography.Title>
                <p className='por-card-desc'>
                  使用驗證工具比對您的帳戶摘要與默克爾路徑，確認您的資產已納入本次儲備快照。
                </p>
                <Typography.Link className='por-link-brand' href='#'>
                  查看驗證說明
                </Typography.Link>
                <div className='por-verify-actions'>
                  <Button type='primary' className='por-btn-primary'>
                    立即驗證
                  </Button>
                  <Button className='por-btn-secondary'>遠端驗證工具指南</Button>
                </div>
              </Card>
            </Col>
          </Row>
        </section>

        <section className='por-section por-center'>
          <Typography.Title level={2} className='por-faq-title'>
            常見問題
          </Typography.Title>
          <Collapse
            bordered={false}
            expandIconPosition='end'
            className='por-collapse'
            items={FAQ_ITEMS}
          />
        </section>
      </Content>

      <Footer className='por-footer'>
        <div className='por-center'>
          <Row gutter={[24, 24]} className='por-footer-grid'>
            <Col xs={24} md={4}>
              <Space direction='vertical' size={16}>
                <Typography.Text strong className='por-footer-brand'>
                  Bitunix
                </Typography.Text>
                <Space size={16} wrap>
                  {['X', 'TG', 'FB', 'YT'].map((s) => (
                    <Typography.Link key={s} className='por-footer-link' href='#'>
                      {s}
                    </Typography.Link>
                  ))}
                </Space>
              </Space>
            </Col>
            {FOOTER_COLUMNS.map((col) => (
              <Col xs={12} sm={8} md={4} key={col.title}>
                <Typography.Title level={5} className='por-footer-col-title'>
                  {col.title}
                </Typography.Title>
                {col.links.map((link) => (
                  <Typography.Link key={link} href='#' className='por-footer-link'>
                    {link}
                  </Typography.Link>
                ))}
              </Col>
            ))}
          </Row>
          <div className='por-footer-bottom'>
            <span>© 2026 Bitunix. 版權所有。</span>
            <span>Trust Badge</span>
          </div>
        </div>
      </Footer>

      <button type='button' className='por-fab' aria-label='客服'>
        <CustomerServiceOutlined className='por-fab-icon' />
      </button>
    </Layout>
  );
}
