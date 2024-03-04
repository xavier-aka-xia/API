import { defineConfig } from "vitepress";

export default defineConfig({
   base: '/payment/v1.36/',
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
              { text: "Table of contents", link: "/en/api-examples" },
              { text: "Preface", link: "/en/preface" },
              {
                text: "Data Encryption",
                link: "/en/APIdocumentationdescription",
              },
            ],
          },
          {
            text: "3. Online Payment <br>(Async mode)",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "3.1 payoutQueue (Bank/Wallet)",
                    link: "/en/3onlinepayment/payoutQueue",
                  },
                  {
                    text: "3.2 payoutQueuePayout (CallBack)",
                    link: "/en/3onlinepayment/payoutQueuePayout",
                  },
                ],
              },
            ],
          },
          {
            text: "4. Offline Payment <br>(Async mode)",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "4.1 payoutQueueV2 <br>(Remit Store)",
                    link: "/en/4Offlinepayment/payoutQueueV2",
                  },
                  {
                    text: "4.2 cancelPayout",
                    link: "/en/4Offlinepayment/cancelPayout",
                  },
                  {
                    text: "4.3 amendTransactionV2",
                    link: "/en/4Offlinepayment/amendTransactionV2",
                  },
                ],
              },
            ],
          },
              {
                text: "5. Offline Payment <br>(Sync mode)",
                collapsed: true,
                items: [
                  {
                    
                    items: [
                      {
                        text: "5.1 payoutInquiry",
                        link: "/en/5OfflinepaymentSync/PayoutInquiry",
                      },
                      {
                        text: "5.2 payoutPayout",
                        link: "/en/5OfflinepaymentSync/PayoutPayout",
                      },
                    ],
                  },
                ],
              },


          {
            text: "6.1 Collection interface (synchronous)",
                collapsed: true,
            items: [
              {
                
                items: [
                  {
                    text: "6.1 collectionInquiry",
                    link: "/en/6Collection/CollectionInquiry",
                  },
                  {
                    text: "6.2 generate711Barcode",
                    link: "/en/6Collection/Generate711Barcode",
                  },
                  {
                    text: "6.3 collectionCollect",
                    link: "/en/6Collection/collectionCollect",
                  },
                ],
              },
            ],
          },


          {
            text: "7. Inquiry APIs",
            collapsed: true,
            items: [
              {

                    items: [
                      {
                        text: "7.1 payoutQueryStatus",
                        link: "/en/7Inquiry/payoutQueryStatus",
                      },
                      {
                        text: "7.2getReportPayout/getReportCollection",
                        link: "/en/7Inquiry/getReportPayout",
                      },
                      {
                        text: "7.3 balanceQuery",
                        link: "/en/7Inquiry/balanceQuery",
                      }              
                    ],

              },
             
            ],
          },

          {
            text: "8. Finance APIs",
                collapsed: true,
            items: [
              {
                
                items: [
                  {
                    text: "8.1 financeNotification",
                    link: "/en/8finance/financeNotification",
                  },
                  {
                    text: "8.2 notificationInquiry",
                    link: "/en/8finance/notificationInquiry",
                  },
                ],
              },
            ],
          },

          {
            text: "9. Test Tools",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "9.1 Payout Tool ",
                    link: "/en/9testtools/Collectionverificationtool",
                  },
                  {
                    text: "9.2 Collection Tool",
                    link: "/en/9testtools/Paymenttestingtools",
                  },
                ],
              },
            ],
          },
          {
            text: "10. Code Table",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "10.1 getNationality",
                    link: "/en/10basiccode/getNationality",
                  },
                  {
                    text: "10.2 getCivilStatus",
                    link: "/en/10basiccode/getCivilStatus",
                  },
                  {
                    text: "10.3 getIdentificationType",
                    link: "/en/10basiccode/getIdentificationType",
                  },
                  {
                    text: "10.4 getTownCity",
                    link: "/en/10basiccode/getTownCity",
                  },
                  {
                    text: "10.5 getProvince",
                    link: "/en/10basiccode/getProvince",
                  },
                  {
                    text: "10.6 getBankCode",
                    link: "/en/10basiccode/getBankCode",
                  },
                ],
              },
            ],
          },
          {
            text: "11. Error Code Table",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "Error Code",
                    link: "/en/11returncode/Backpropagationmessagedefinition",
                  },
                ],
              },
            ],
          },
          {
            text: "12. Channel Code table",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    items: [
                      {
                        text: "Payout Channel Code",
                        link: "/en/12merchantcode/Paymentpipeline",
                      },
                    ],
                  },
                ],
              },
              {
                items: [
                  {
                    items: [
                      {
                        text: "Collection Channel Code",
                        link: "/en/12merchantcode/Paymentpipeline1",
                      },
                    ],
                  },
                ],
              },
            ],
          },

          {
            text: "13. Rnew Credentials",
            collapsed: true,
            items: [
              {
                items: [
                  {
                    text: "Rnew Credentials",
                    link: "/en/13Changekeyprocess/Changekeyprocess",
                  },
                ],
              },
            ],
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
          { text: "目录", link: "/api-examples" },
          { text: "前言", link: "/preface" },
          { text: "数据加密", link: "/APIdocumentationdescription" },
        ],
      },

      {
        text: "3. 线上支付 (非同步)",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "3.1 推送交易 (银行、钱包)(payoutQueue)",
                link: "/3onlinepayment/payoutQueue",
              },
              {
                text: "3.2 回调交易结果(payoutQueuePayout)",
                link: "/3onlinepayment/payoutQueuePayout",
              },
            ],
          },
        ],
      },
      {
        text: "4. 线下支付 (非同步)",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "4.1 推送交易 (汇款店)(payoutQueueV2)",
                link: "/4Offlinepayment/payoutQueueV2",
              },
              {
                text: "4.2 取消交易 <br>(cancelPayout)",
                link: "/4Offlinepayment/cancelPayout",
              },
              {
                text: "4.3 修改交易(amendTransactionV2)",
                link: "/4Offlinepayment/amendTransactionV2",
              },
            ],
          },
        ],
      },

              {
                text: "5. 线下支付 (同步)",
                collapsed: true,
                items:[
                  {
                    items: [
                      {
                        text: "5.1 支付验证<br>(payoutInquiry)",
                        link: "/5OfflinepaymentSync/PayoutInquiry",
                      },
                      {
                        text: "5.2 支付确认<br>(payoutPayout)",
                        link: "/5OfflinepaymentSync/PayoutPayout",
                      },
                    ],
                  }
                ]
              },

      {
        text: "6. 收款接口 (同步)",
        collapsed: true,
        items:[
          {
            items: [
              {
                text: "6.1 收款验证(collectionInquiry)",
                link: "/6Collection/CollectionInquiry",
              },
              {
                text: "6.2 7-11收款条码(generate711Barcode)",
                link: "/6Collection/Generate711Barcode",
              },
              {
                text: "6.3 收款确认(collectionCollect)",
                link: "/6Collection/collectionCollect",
              },
            ],
          }
        ]
      },


              {
                text: "7. 查询功能",
                collapsed: true,
               items:[
                {
                  items: [
                    {
                      text: "7.1 支付状态查询(payoutQueryStatus)",
                      link: "/7Inquiry/payoutQueryStatus",
                    },
                    {
                      text: "7.2 交易报表查询(7.2getReportPayout/getReportCollection)",
                      link: "/7Inquiry/getReportPayout",
                    },
                    {
                      text: "7.3 余额查询<br>(balanceQuery)",
                      link: "/7Inquiry/balanceQuery",
                    },
                  ],
                }
               ]
              },
             

      {
        text: "8. 财务功能",
        collapsed: true,
        items:[
          {
            items: [
              {
                text: "8.1 通知接口(financeNotification)",
                link: "/8finance/financeNotification",
              },
              {
                text: "8.2 查詢接口(notificationInquiry)",
                link: "/8finance/notificationInquiry",
              },
            ],
          }
        ]
      },
      {
        text: "9. 测试工具",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "9.1 支付测试工具",
                link: "/9testtools/Paymenttools",
              },
              {
                text: "9.2 收款测试工具",
                link: "/9testtools/Collectiontools",
              },
            ],
          },
        ],
      },
      {
        text: "10. 基本代码表",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "10.1 取得国别定义(getNationality)",
                link: "/10basiccode/getNationality",
              },
              {
                text: "10.2 取得公民状态(getCivilStatus)",
                link: "/10basiccode/getCivilStatus",
              },
              {
                text: "10.3 取得身份验证类别(getIdentificationType)",
                link: "/10basiccode/getIdentificationType",
              },
              {
                text: "10.4 取得城巿代码(getTownCity)",
                link: "/10basiccode/getTownCity",
              },
              {
                text: "10.5 取得省份代码(getProvince)",
                link: "/10basiccode/getProvince",
              },
              {
                text: "10.6 取得银行代码(getBankCode)",
                link: "/10basiccode/getBankCode",
              },
            ],
          },
        ],
      },
      {
        text: "11. 返回代码表",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "回传代码",
                link: "/11returncode/Backpropagationmessagedefinition",
              },
            ],
          },
        ],
      },
      {
        text: "12.渠道代码",
        collapsed: true,
        items: [
          {
            items: [
              {
                items: [
                  {
                    text: "支付渠道代码",
                    link: "/12merchantcode/Paymentpipeline",
                  },
                ],
              },
            ],
          },
          {
            items: [
              {
                items: [
                  {
                    text: "收款渠道代码",
                    link: "/12merchantcode/Paymentpipeline1",
                  },
                ],
              },
            ],
          },
        ],
      },

      {
        text: "13. 密钥更改",
        collapsed: true,
        items: [
          {
            items: [
              {
                text: "更改密钥流程",
                link: "/13Changekeyprocess/Changekeyprocess",
              },
            ],
          },
        ],
      },
    ],
  },
});
