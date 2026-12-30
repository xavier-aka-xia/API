import { defineConfig } from "vitepress";
import responsiveImages from "./plugins/responsive-images.mjs";

export default defineConfig({
  base: '/Portal/v2.8/',
  title: "SKYPAY",
  description: "A VitePress Site",
  appearance:false,
  locales: {
    root: {
      lang: "zh-CN",
      label: "简体中文",
      selectText: "简体中文",
    },
    en: {
      lang: "en-US",
      label: "English",
      selectText: "English",
      themeConfig: {
        nav: [{ text: "Home", link: "/en/Version1" }],
        docFooter: {
          prev: "previous page",
          next: "next page",
        },
        sidebar: [
          {
            text: "Introduction",
            items: [
              { text: "Version", link: "/en/Version1" },
              
            ],
          },
          {
            text: "Introduction to Basic Functions",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "Preface",
                    link: "/en/1basic/one",
                  },
                  {
                    text: "Login and reset password",
                    link: "/en/1basic/two",
                  },
                  {
                    text: "Two-factor authentication",
                    link: "/en/1basic/three",
                  },
                  {
                    text: "Page Layout",
                    link: "/en/1basic/four",
                  },
                  {
                    text: "List of transactions",
                    link: "/en/1basic/five",
                  },
                  {
                    text: "Transaction Details",
                    link: "/en/1basic/six",
                  },
                  {
                    text: "Paging and exporting",
                    link: "/en/1basic/seven",
                  },
                ],
              },
            ],
          },
          {
            text: "DASHBOARD",
            collapsed: true,
            items: [
              
                
                  {
                    text: "DASHBOARD",
                    link: "/en/2yibiao/one",
                  },
                ],
              },
              {
                text: "WALLET",
                collapsed: true,
               items:[
                {
                  items: [
                    {
                      text: "Wallet",
                      link: "/en/10wallet/one",
                    },
                    {
                      text: "Deposits",
                      link: "/en/10wallet/two",
                    },
                    {
                      text: "Withdrawal",
                      link: "/en/10wallet/three",
                    },
                    {
                      text: "Settlement USD",
                      link: "/en/10wallet/four",
                    },
                  ],
                }
               ]
              },
                 {
                    text: "Payment",
                    collapsed: true,
                    items:[
                      {
                        items: [
                          {
                            text: "Payout",
                            link: "/en/3payment/one",
                          },
                          {
                            text: "Collection",
                            link: "/en/3payment/two",
                          },
                          // {
                          //   text: "3.3Collection VA",
                          //   link: "/en/3payment/three",
                          // },
                          {
                            text: "Balance",
                            link: "/en/3payment/four",
                          },
                          {
                            text: "Deposits",
                            link: "/en/3payment/five",
                          },
                          {
                            text: "Settlements",
                            link: "/en/3payment/six",
                          },
                          {
                            text: "Tickets",
                            link: "/en/3payment/seven",
                          },
                          {
                            text: "Online Payment",
                            link: "/en/3payment/eight",
                          },
                          // {
                          //   text: "3.8 Sub Merchant",
                          //   link: "/en/3payment/nine",
                          // },
                          {
                            text: "Payroll",
                            link: "/en/3payment/ten",
                          },
                          {
                            text: "Payroll Upload",
                            link: "/en/3payment/eleven",
                          },
                          {
                            text: "QR Ph Generator",
                            link: "/en/3payment/twelve",
                          },
                          {
                            text: "QR Ph Management",
                            link: "/en/3payment/thirteen",
                          },
                          {
                            text: "Payment Links",
                            link: "/en/3payment/fourteen",
                          },
                        ],
                      }
                    ]
                  },
          {
            text: "RATE SCHEME",
            collapsed: true,
            items:[
              {
                items: [
                  {
                    text: "Report",
                    link: "/en/4rate/one",
                  },
                ],
              }
            ]
          },
                  {
                    text: "SYSTEM",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "Access Key",
                          link: "/en/5system/one",
                        },
                        {
                          text: "Callback",
                          link: "/en/5system/two",
                        },
                        {
                          text: "Change CRED",
                          link: "/en/5system/three",
                        },
                        {
                          text: "Calendar",
                          link: "/en/5system/four",
                        },
                        {
                         text: "Settings",
                         link: "/en/5system/five",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "Payout Tools",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "Payout Tools",
                          link: "/en/6tool/one",
                        },
                        {
                          text: "Collection Tools",
                          link: "/en/6tool/two",
                        },
                        {
                          text: "Collection VA",
                          link: "/en/6tool/three",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "PAYROLL",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "Payroll Schedule",
                          link: "/en/7payroll/one",
                        },
                        {
                          text: "Payroll Transactions",
                          link: "/en/7payroll/two",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "SERVICE-FEE",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "Service Fee Summary",
                          link: "/en/8sf/sf",
                        },
                        {
                          text: "Service Fee Detail",
                          link: "/en/8sf/sd",
                        },
                        {
                          text: "Service Invoice Filling",
                          link: "/en/8sf/if",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "CHANNEL",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "Disbursement Gateway Status",
                          link: "/en/11cn/one",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "VIRTUAL-ACCOUNT",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                        text: "Collection",
                        link: "/en/9va/one",
                      },
                        {
                          text: "Sub Merchant",
                          link: "/en/9va/two",
                        },
                       
                      ],
                    }
                   ]
                  },
        ],
      },
    },
  },
  head: [["link", { rel: "icon", href: "/favicon.png" }]],
  // 源码目录
  srcDir: "./src",
  // 打包后的代码目录
  outDir: "./dist",
  link: "/",
  markdown: {
    config(md) {
      md.use(responsiveImages);
    },
  },
  themeConfig: {
    
    docFooter: {
      prev: "上一页",
      next: "下一页",
    },
    logo: "/logo.svg",
    siteTitle: false,
    
    search: {
      provider: "local",
    },
    
    nav: [{ text: "Home", link:  "/Version1" }],
    sidebar: [
      {
        text: "文档介绍",
        items: [
          { text: "版本", link: "/Version1" },
          
        ],
      },

      {
        text: "基本功能介绍",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "前言",
                link: "/1basic/one",
              },
              {
                text: "登录与重置密码",
                link: "/1basic/two",
              },
              {
                text: "双重验证",
                link: "/1basic/three",
              },
              {
                text: "页面布局",
                link: "/1basic/four",
              },
              {
                text: "交易列表",
                link: "/1basic/five",
              },
              {
                text: "交易详情",
                link: "/1basic/six",
              },
              {
                text: "分页及导出",
                link: "/1basic/seven",
              },
            ],
          },
        ],
      },
      {
        text: "仪表盘",
        collapsed: true,
        items: [
          
            
              {
                text: "仪表盘",
                link: "/2yibiao/one",
              },
            ],
          },
          {
                text: "WALLET",
                collapsed: true,
               items:[
                {
                  items: [
                    {
                      text: "钱包",
                      link: "/10wallet/one",
                    },
                    {
                      text: "充值",
                      link: "/10wallet/two",
                    },
                    {
                      text: "提现",
                      link: "/10wallet/three",
                    },
                    {
                      text: "美元结算",
                      link: "/10wallet/four",
                    },
                  ],
                }
               ]
              },
             {
                text: "支付管理",
                collapsed: true,
                items:[
                  {
                    items: [
                      {
                        text: "支付",
                        link: "/3payment/one",
                      },
                      {
                        text: "收款",
                        link: "/3payment/two",
                      },
                      // {
                      //   text: "3.3VA收款",
                      //   link: "/3payment/three",
                      // },
                      {
                        text: "余额",
                        link: "/3payment/four",
                      },
                      {
                        text: "存款",
                        link: "/3payment/five",
                      },
                      {
                        text: "结算",
                        link: "/3payment/six",
                      },
                      {
                        text: "单据",
                        link: "/3payment/seven",
                      },
                      {
                        text: "线上支付",
                        link: "/3payment/eight",
                      },
                      // {
                      //   text: "3.8子商户",
                      //   link: "/3payment/nine",
                      // },
                      {
                        text: "工资单",
                        link: "/3payment/ten",
                      },
                      {
                        text: "工资单上传",
                        link: "/3payment/eleven",
                      },
                       {
                            text: "QR Ph Generator",
                            link: "/3payment/twelve",
                          },
                          {
                            text: "QR Ph Management",
                            link: "/3payment/thirteen",
                          },
                          {
                            text: "Payment Links",
                            link: "/3payment/fourteen",
                          },
                    ],
                  }
                ]
              },
      {
        text: "费率方案",
        collapsed: true,
        items:[
          {
            items: [
              {
                text: "费率报表",
                link: "/4rate/one",
              },
            ],
          }
        ]
      },
              {
                text: "系统",
                collapsed: true,
               items:[
                {
                  items: [
                    {
                      text: "金钥",
                      link: "/5system/one",
                    },
                    {
                      text: "回调",
                      link: "/5system/two",
                    },
                    {
                      text: "更改金钥",
                      link: "/5system/three",
                    },
                    {
                      text: "日历",
                      link: "/5system/four",
                    },
                    {
                      text: "设置",
                      link: "/5system/five",
                    },
                  ],
                }
               ]
              },
              {
                text: "测试工具",
                collapsed: true,
               items:[
                {
                  items: [
                    {
                      text: "放款",
                      link: "/6tool/one",
                    },
                    {
                      text: "收款",
                      link: "/6tool/two",
                    },
                    {
                      text: "VA收款",
                      link: "/6tool/three",
                    },
                  ],
                }
               ]
              },
              {
                text: "薪资代发",
                collapsed: true,
               items:[
                {
                  items: [
                    {
                      text: "代发申请",
                      link: "/7payroll/one",
                    },
                    {
                      text: "代发明细",
                      link: "/7payroll/two",
                    },
                  ],
                }
               ]
              },
              {
                    text: "SERVICE-FEE",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "Service Fee Summary",
                          link: "/8sf/sf",
                        },
                        {
                          text: "Service Fee Detail",
                          link: "/8sf/sd",
                        },
                        {
                          text: "Service Invoice Filling",
                          link: "/8sf/if",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "渠道",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                          text: "打款网关状态",
                          link: "/11cn/one",
                        },
                      ],
                    }
                   ]
                  },
                  {
                    text: "VIRTUAL-ACCOUNT",
                    collapsed: true,
                   items:[
                    {
                      items: [
                        {
                        text: "VA收款",
                        link: "/9va/one",
                      },
                        {
                          text: "子商户",
                          link: "/9va/two",
                        },
                       
                      ],
                    }
                   ]
                  },
    ],
  },
});
