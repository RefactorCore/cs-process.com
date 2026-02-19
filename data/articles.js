// CS Manual Data - Structured from Google Doc Flowchart
// Each article represents a customer service scenario with conditional steps

const ARTICLES = {
  // ========================================
  // PAYPAL PROCEDURES
  // ========================================
  
  "paypal-did-not-receive": {
    id: "paypal-did-not-receive",
    title: "Did Not Receive Item (PayPal)",
    category: "paypal",
    tags: ["non-delivery", "tracking", "lost", "paypal"],
    steps: [
      {
        type: "step",
        title: "Check Track & Trace Link",
        description: "First, check the track & trace link of the package to see if it's delivered or stuck in transit."
      },
      {
        type: "decision",
        title: "What is the tracking status?",
        options: [
          {
            label: "Still In Transit",
            action: "still-in-transit",
            steps: [
              {
                type: "step",
                title: "Contact Customer — Package On Its Way",
                description: "Contact the customer by email and tell them the package is on its way. Apologize for the delay and offer them a $20 Gift Coupon."
              }
            ]
          },
          {
            label: "Delivered",
            action: "delivered",
            steps: [
              {
                type: "step",
                title: "Check Address with Customer",
                description: "Check with the customer if the address is correct. Validate the address with the address known in Shopify."
              },
              {
                type: "decision",
                title: "Is the address correct?",
                options: [
                  {
                    label: "Correct Address",
                    steps: [
                      {
                        type: "step",
                        title: "Ask Customer to Check Locally",
                        description: "Ask the customer to check the local post office / neighbours."
                      },
                      {
                        type: "step",
                        title: "Request Proof of Delivery",
                        description: "Ask Proof of Delivery from supplier and send the Proof of Delivery. Check with the customer if address is correct."
                      },
                      {
                        type: "decision",
                        title: "Did the customer find the order?",
                        options: [
                          {
                            label: "Still Not Found",
                            steps: [
                              {
                                type: "step",
                                title: "Offer 50% Refund OR Replacement",
                                description: "Apologize to the customer and offer 50% refund OR replacement."
                              },
                              {
                                type: "decision",
                                title: "Customer choice:",
                                options: [
                                  {
                                    label: "50% Refund Accepted",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Process 50% Refund",
                                        description: "Initiate a 50% refund on Shopify. Once again deeply apologize to the customer. Contact the supplier and make sure we get a full refund from the supplier."
                                      }
                                    ]
                                  },
                                  {
                                    label: "Replacement Accepted",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Send Replacement",
                                        description: "Contact the supplier, mention the customer needs a replacement. Let supplier know the address is correct. Make sure they send out a new item ASAP. Send the new tracking information to the customer by using the template, apologize and give a 10% coupon code for the hassle."
                                      }
                                    ]
                                  },
                                  {
                                    label: "Still Claims Not Received",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Ask Customer to Wait",
                                        description: "Ask the customer to wait for 2 more days and offer them a $20 coupon for the inconvenience."
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          },
                          {
                            label: "Order Received",
                            steps: [
                              {
                                type: "step",
                                title: "Confirm & Offer Coupon",
                                description: "Show we are happy the customer received the order and give a 10% coupon code for the hassle."
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    label: "Incorrect Address",
                    steps: [
                      {
                        type: "step",
                        title: "Update Address & Resend",
                        description: "Change the address in Shopify. Contact the supplier, mention the customer needs a replacement. Send the new address to the supplier. Make sure they send out a new item ASAP. Send the new tracking information to the customer and give a 10% coupon code for the hassle."
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            label: "Lost in Transit",
            action: "lost-in-transit",
            steps: [
              {
                type: "step",
                title: "Check Address with Customer",
                description: "Check with the customer if the address is correct. Validate the address with the address known in Shopify."
              },
              {
                type: "decision",
                title: "Is the address correct?",
                options: [
                  {
                    label: "Correct Address — Send Replacement",
                    steps: [
                      {
                        type: "step",
                        title: "Resend to Correct Address",
                        description: "Contact the supplier, mention the customer needs a replacement. Let supplier know the address is correct. Make sure they send out a new item ASAP. Send the new tracking information to the customer and give a 10% coupon code for the hassle."
                      }
                    ]
                  },
                  {
                    label: "Incorrect Address — Update & Resend",
                    steps: [
                      {
                        type: "step",
                        title: "Update Address in Shopify & Resend",
                        description: "Change the address in Shopify. Contact the supplier, mention the customer needs a replacement. Send the new address to the supplier. Make sure they send out a new item ASAP."
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "paypal-bad-quality": {
    id: "paypal-bad-quality",
    title: "Bad Quality (PayPal)",
    category: "paypal",
    tags: ["quality", "defective", "faulty", "paypal"],
    steps: [
      {
        type: "step",
        title: "Request Photos",
        description: "Our main focus is to prevent a dispute on PayPal. Contact the customer by their email. First, we ask the customer for a description of the faulty good and ask for a picture so we can validate it."
      },
      {
        type: "step",
        title: "Determine if Bad Quality",
        description: "Review the photos. Confirm this is a bad quality issue (not a fabrication error)."
      },
      {
        type: "decision",
        title: "Ask: Does customer want a replacement?",
        options: [
          {
            label: "They Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Contact Supplier for Replacement",
                description: "Contact the supplier, mention the customer wants a replacement. Send the picture of the faulty good with it so the supplier knows it's their fault. Make sure they send out a new item ASAP. Send the new tracking information to the customer, apologize again and give a 10% coupon code for the hassle."
              }
            ]
          },
          {
            label: "They Do NOT Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Offer 25% Refund (First Offer)",
                description: "We will first try to negotiate with the customer by offering partial refunds. The first offer we'll send is a 25% refund."
              },
              {
                type: "decision",
                title: "Did they accept 25%?",
                options: [
                  {
                    label: "Refund Declined",
                    steps: [
                      {
                        type: "step",
                        title: "Offer 50% Refund OR 100% Coupon Code",
                        description: "We will try a bigger partial refund. Offer 2 choices: a 50% refund OR 100% coupon code."
                      },
                      {
                        type: "decision",
                        title: "Customer choice:",
                        options: [
                          {
                            label: "50% Refund Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Process 50% Refund",
                                description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                              }
                            ]
                          },
                          {
                            label: "100% Coupon Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Send 100% Coupon",
                                description: "Once again deeply apologize to the customer by using the template 'Faulty Good (Bad Quality) | 100% Coupon accepted'. Send the coupon code and let customer know we are looking forward to process her new order with care."
                              }
                            ]
                          },
                          {
                            label: "Refund Declined",
                            steps: [
                              {
                                type: "step",
                                title: "Offer 75% Refund",
                                description: "We will try an even bigger partial refund. Offer a 75% refund."
                              },
                              {
                                type: "decision",
                                title: "Did they accept 75%?",
                                options: [
                                  {
                                    label: "75% Refund Accepted",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Process 75% Refund",
                                        description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                                      }
                                    ]
                                  },
                                  {
                                    label: "Refund Declined — Request Return",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Send Return Form",
                                        description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                                      },
                                      {
                                        type: "step",
                                        title: "Wait for Return & Process Full Refund",
                                        description: "Now we wait for the customer to send us the tracking link so we can track the order. Inform the Supply Chain Manager once the tracking has been received. Upload all the information to PayPal and upload all the conversations we had with the customer to explain we're now going to wait for the return. Once the order has arrived in China, ask the supplier if they have received the order. If so, you can fully refund the customer."
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    label: "25% Accepted",
                    steps: [
                      {
                        type: "step",
                        title: "Process 25% Refund",
                        description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "paypal-fabrication-error": {
    id: "paypal-fabrication-error",
    title: "Fabrication Error (PayPal)",
    category: "paypal",
    tags: ["fabrication", "defective", "manufacturing", "paypal"],
    steps: [
      {
        type: "step",
        title: "Request Photos",
        description: "Our main focus is to prevent a dispute on PayPal. Contact the customer by their email. Ask the customer for a description of the faulty good and ask for a picture so we can validate it."
      },
      {
        type: "step",
        title: "Confirm Fabrication Error",
        description: "Review the photos. This means our supplier did not send a good product (fabrication error, not general quality issue)."
      },
      {
        type: "decision",
        title: "Ask: Does customer want a replacement?",
        options: [
          {
            label: "They Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Contact Supplier for Replacement",
                description: "Contact the supplier, mention the customer wants a replacement. Send the picture of the faulty good with it so the supplier knows it's their fault. Make sure they send out a new item ASAP. Send the new tracking information to the customer and give a 10% coupon code for the hassle."
              }
            ]
          },
          {
            label: "They Do NOT Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Offer 30% Refund OR 100% Coupon Code",
                description: "We will first try to negotiate with the customer by offering partial refunds. The first offer includes 2 options: a 30% refund OR 100% coupon code and apologize deeply again for our mistake, ask them how we can make them a happy customer again."
              },
              {
                type: "decision",
                title: "Customer choice:",
                options: [
                  {
                    label: "Accepted 30%",
                    steps: [
                      {
                        type: "step",
                        title: "Process 30% Refund",
                        description: "Initiate a 30% refund on Shopify. Once again deeply apologize to the customer. Contact the supplier and make sure we get a full refund from the supplier."
                      }
                    ]
                  },
                  {
                    label: "100% Coupon Accepted",
                    steps: [
                      {
                        type: "step",
                        title: "Send 100% Coupon",
                        description: "Send a 100% Coupon. Once again deeply apologize to the customer. Contact the supplier and make sure we get a full refund from the supplier."
                      }
                    ]
                  },
                  {
                    label: "Declined Offers",
                    steps: [
                      {
                        type: "step",
                        title: "Offer 30% Refund OR Resend",
                        description: "We will try a bigger partial refund. Offer 2 choices: a 30% refund OR a Resend."
                      },
                      {
                        type: "decision",
                        title: "Customer choice:",
                        options: [
                          {
                            label: "30% Refund Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Process 30% Refund",
                                description: "Initiate a 30% refund on Shopify. Once again deeply apologize to the customer. Contact the supplier and make sure we get a full refund from the supplier."
                              }
                            ]
                          },
                          {
                            label: "Accepted Resend",
                            steps: [
                              {
                                type: "step",
                                title: "Process Resend",
                                description: "Contact the supplier, mention the customer wants a resend. Make sure they send out a new item ASAP. Send the new tracking information to the customer and offer a 10% coupon code for the hassle."
                              }
                            ]
                          },
                          {
                            label: "Declined Refund",
                            steps: [
                              {
                                type: "step",
                                title: "Offer 50% Refund",
                                description: "We will try a bigger partial refund. Offer a 50% refund and apologize deeply again for our mistake, ask them how we can make them a happy customer again."
                              },
                              {
                                type: "decision",
                                title: "Did they accept 50%?",
                                options: [
                                  {
                                    label: "50% Refund Accepted",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Process 50% Refund",
                                        description: "Initiate a 50% refund on Shopify. Once again deeply apologize to the customer. Contact the supplier and make sure we get a full refund from the supplier."
                                      }
                                    ]
                                  },
                                  {
                                    label: "Refund Declined — Request Return",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Send Return Form",
                                        description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                                      },
                                      {
                                        type: "step",
                                        title: "Wait for Return & Full Refund",
                                        description: "Now we wait for the customer to send us the tracking link so we can track the order. Inform the Supply Chain Manager once the tracking has been received. Upload all the information to PayPal and upload all the conversations we had with the customer to explain we're now going to wait for the return. Once the order has arrived in China, ask the supplier if they have received the order. If so, you can fully refund the customer."
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "paypal-ordered-incorrect-size": {
    id: "paypal-ordered-incorrect-size",
    title: "Ordered Incorrect Size (PayPal)",
    category: "paypal",
    tags: ["wrong size", "customer error", "paypal"],
    steps: [
      {
        type: "step",
        title: "Offer 10% Refund",
        description: "Offer a 10% refund and apologize for the hassle."
      },
      {
        type: "decision",
        title: "Did they accept 10%?",
        options: [
          {
            label: "Accepted 10%",
            steps: [
              {
                type: "step",
                title: "Process 10% Refund",
                description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
              }
            ]
          },
          {
            label: "Refund Declined",
            steps: [
              {
                type: "step",
                title: "Offer 20% Refund",
                description: "We will try a bigger partial refund. Offer a 20% refund."
              },
              {
                type: "decision",
                title: "Did they accept 20%?",
                options: [
                  {
                    label: "Accepted 20%",
                    steps: [
                      {
                        type: "step",
                        title: "Process 20% Refund",
                        description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                      }
                    ]
                  },
                  {
                    label: "Refund Declined",
                    steps: [
                      {
                        type: "step",
                        title: "Offer 30% Refund OR 100% Coupon",
                        description: "Offer 2 choices: a 30% refund OR 100% coupon code."
                      },
                      {
                        type: "decision",
                        title: "Customer choice:",
                        options: [
                          {
                            label: "Accepted 30%",
                            steps: [
                              {
                                type: "step",
                                title: "Process 30% Refund",
                                description: "Initiate a 30% refund on Shopify. Once again deeply apologize to the customer."
                              }
                            ]
                          },
                          {
                            label: "100% Coupon Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Send 100% Coupon",
                                description: "Send the coupon code and let customer know we are looking forward to process their new order with care."
                              }
                            ]
                          },
                          {
                            label: "Declined — Request Return",
                            steps: [
                              {
                                type: "step",
                                title: "Send Return Form",
                                description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                              },
                              {
                                type: "step",
                                title: "Wait for Return & Full Refund",
                                description: "Inform the Supply Chain Manager once the tracking has been received. Once the order has arrived in China and supplier confirms receipt, you can fully refund the customer."
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "paypal-unhappy": {
    id: "paypal-unhappy",
    title: "Customer Unhappy (PayPal)",
    category: "paypal",
    tags: ["unhappy", "dissatisfied", "no fault", "paypal"],
    steps: [
      {
        type: "step",
        title: "Offer 10% Refund",
        description: "When we have sent the right item, right size, and no defects, but customer is just unhappy or just does not like the item: Offer a 10% refund and let them know we are sad to hear they are not satisfied with our product and ask what we can improve."
      },
      {
        type: "decision",
        title: "Did they accept 10%?",
        options: [
          {
            label: "Accepted 10%",
            steps: [
              {
                type: "step",
                title: "Process 10% Refund",
                description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
              }
            ]
          },
          {
            label: "Refund Declined",
            steps: [
              {
                type: "step",
                title: "Offer 20% Refund",
                description: "We will try a bigger partial refund. Offer a 20% refund."
              },
              {
                type: "decision",
                title: "Did they accept 20%?",
                options: [
                  {
                    label: "Accepted 20%",
                    steps: [
                      {
                        type: "step",
                        title: "Process 20% Refund",
                        description: "Once again deeply apologize to the customer and notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                      }
                    ]
                  },
                  {
                    label: "Declined — Request Return",
                    steps: [
                      {
                        type: "step",
                        title: "Send Return Form",
                        description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                      },
                      {
                        type: "step",
                        title: "Wait for Return & Full Refund",
                        description: "Inform the Supply Chain Manager once the tracking has been received. Upload all information to PayPal. Once the order has arrived in China and supplier confirms receipt, you can fully refund the customer."
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "paypal-received-incorrect-size": {
    id: "paypal-received-incorrect-size",
    title: "Received Incorrect Size (PayPal)",
    category: "paypal",
    tags: ["wrong size", "supplier error", "paypal"],
    steps: [
      {
        type: "step",
        title: "Request Photo Proof",
        description: "If the customer ordered a 10 inch pan but received 11 inch pan, this is the mistake from our supplier. First we want to check if this is really the case, by asking for photo proof."
      },
      {
        type: "decision",
        title: "Is it indeed the wrong size?",
        options: [
          {
            label: "It is Indeed Wrong Size",
            steps: [
              {
                type: "step",
                title: "Contact Supplier for Resend",
                description: "Contact the supplier, mention the customer needs a resend because of their mistake of sending the wrong size. Make sure they send out a new item ASAP. Now wait for the supplier to send us the new tracking."
              },
              {
                type: "step",
                title: "Send New Tracking to Customer",
                description: "Send the new tracking information to the customer and offer a 10% coupon code for the hassle."
              },
              {
                type: "step",
                title: "Confirm Order Received",
                description: "Show we are happy the customer received the order and give a 10% coupon code for the hassle."
              }
            ]
          },
          {
            label: "Correct Size",
            steps: [
              {
                type: "step",
                title: "Explain Correct Size & Offer Coupon",
                description: "Explain that this is the correct size which has been ordered. Offer a 20% coupon code for the inconvenience."
              }
            ]
          }
        ]
      }
    ]
  },

  // Additional PayPal articles can be added here...

  // ========================================
  // CREDIT CARD & iDEAL PROCEDURES
  // ========================================

  "credit-did-not-receive": {
    id: "credit-did-not-receive",
    title: "Did Not Receive Item (Credit Card & iDEAL)",
    category: "credit",
    tags: ["non-delivery", "tracking", "lost", "credit card", "ideal"],
    steps: [
      {
        type: "step",
        title: "Check Track & Trace Link",
        description: "First, check the track & trace link of the package to see if it's delivered or stuck in transit."
      },
      {
        type: "decision",
        title: "What is the tracking status?",
        options: [
          {
            label: "Delivered",
            steps: [
              {
                type: "step",
                title: "Check Address with Customer",
                description: "Check with the customer if the address is correct. In the meantime already ask supplier for POD. Validate the address that is known in Shopify."
              },
              {
                type: "decision",
                title: "Is the address correct?",
                options: [
                  {
                    label: "Correct Address",
                    steps: [
                      {
                        type: "step",
                        title: "Ask Customer to Check Locally",
                        description: "Ask the customer to check the local post office / neighbours."
                      },
                      {
                        type: "step",
                        title: "Send Proof of Delivery",
                        description: "Send the Proof Of Delivery to the customer that we received from the Supplier."
                      },
                      {
                        type: "decision",
                        title: "Did customer find the order?",
                        options: [
                          {
                            label: "Still Not Found",
                            steps: [
                              {
                                type: "step",
                                title: "Inform Customer — No Further Action",
                                description: "Let customer know there is nothing we can do unfortunately. Say we are sorry and let customer check with courier."
                              }
                            ]
                          },
                          {
                            label: "Order Received",
                            steps: [
                              {
                                type: "step",
                                title: "Confirm & Offer Coupon",
                                description: "Show we are happy the customer received the order. Give a 10% coupon code for the hassle."
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  },
                  {
                    label: "Incorrect Address",
                    steps: [
                      {
                        type: "step",
                        title: "Update Address & Resend",
                        description: "Change the address in Shopify. Contact the supplier, mention the customer needs a replacement. Send the new address to the supplier. Make sure they send out a new item ASAP. Send the new tracking information to the customer by using the template and give a 10% coupon code for the hassle."
                      }
                    ]
                  }
                ]
              }
            ]
          },
          {
            label: "Lost in Transit",
            steps: [
              {
                type: "step",
                title: "Check Address & Resend",
                description: "Check with the customer if the address is correct. Validate the address that is known in Shopify. Contact the supplier, mention the customer needs a replacement. Let supplier know the address is correct. Make sure they send out a new item ASAP."
              }
            ]
          }
        ]
      }
    ]
  },

  "credit-bad-quality": {
    id: "credit-bad-quality",
    title: "Bad Quality (Credit Card & iDEAL)",
    category: "credit",
    tags: ["quality", "defective", "faulty", "credit card", "ideal"],
    steps: [
      {
        type: "step",
        title: "Request Photos",
        description: "Our main focus is to prevent a chargeback on credit cards. Contact the customer by their email. Ask the customer for a description of the faulty good and ask for a picture so we can validate it."
      },
      {
        type: "step",
        title: "Confirm Bad Quality",
        description: "Review the photos. This means our supplier did not send a good quality product."
      },
      {
        type: "decision",
        title: "Ask: Does customer want a replacement?",
        options: [
          {
            label: "They Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Contact Supplier for Replacement",
                description: "Contact the supplier, mention the customer wants a replacement. Send the picture of the faulty good with it so the supplier knows it's their fault. Make sure they send out a new item ASAP. Send the new tracking information to the customer and our apologies. Offer a 10% coupon code for the hassle."
              }
            ]
          },
          {
            label: "They Do NOT Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Offer 10% Refund",
                description: "We will first try to negotiate with the customer by offering partial refunds. The first offer we'll send is a 10% refund and our deepest apologies for the inconvenience."
              },
              {
                type: "decision",
                title: "Did they accept 10%?",
                options: [
                  {
                    label: "10% Refund Accepted",
                    steps: [
                      {
                        type: "step",
                        title: "Process 10% Refund",
                        description: "Once again deeply apologize to the customer. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund. Initiate a 10% refund on Shopify. Contact the supplier and let them know their mistake; make sure we get a full refund from the supplier."
                      }
                    ]
                  },
                  {
                    label: "Refund Declined",
                    steps: [
                      {
                        type: "step",
                        title: "Offer 20% Refund OR 75% Coupon",
                        description: "We will try a bigger partial refund. Offer 2 choices: a 20% refund OR 75% coupon code."
                      },
                      {
                        type: "decision",
                        title: "Customer choice:",
                        options: [
                          {
                            label: "20% Refund Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Process 20% Refund",
                                description: "Once again deeply apologize to the customer and let them know the 20% refund is being made. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund. Initiate a 20% refund on Shopify. Contact the supplier and make sure we get a full refund from the supplier."
                              }
                            ]
                          },
                          {
                            label: "75% Coupon Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Send 75% Coupon",
                                description: "Once again deeply apologize to the customer and send the 75% coupon. Send the coupon code and let customer know we are looking forward to process her new order with care."
                              }
                            ]
                          },
                          {
                            label: "Refund Declined — Request Return",
                            steps: [
                              {
                                type: "step",
                                title: "Send Return Form",
                                description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                              },
                              {
                                type: "step",
                                title: "Wait for Return & Full Refund",
                                description: "Now we wait for the customer to send us the tracking link so we can track the order. Inform the Supply Chain Manager once the tracking has been received. Once the order has arrived in China, ask the supplier if they have received the order. If so, you can fully refund the customer."
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "credit-fabrication-error": {
    id: "credit-fabrication-error",
    title: "Fabrication Error (Credit Card & iDEAL)",
    category: "credit",
    tags: ["fabrication", "defective", "manufacturing", "credit card", "ideal"],
    steps: [
      {
        type: "step",
        title: "Request Photos",
        description: "Our main focus is to prevent a chargeback on credit cards. Contact the customer by their email. Ask the customer for a description of the faulty good and ask for a picture so we can validate it."
      },
      {
        type: "step",
        title: "Confirm Fabrication Error",
        description: "Review the photos. This means our supplier did not send a good product."
      },
      {
        type: "decision",
        title: "Ask: Does customer want a replacement?",
        options: [
          {
            label: "They Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Contact Supplier for Replacement",
                description: "Contact the supplier, mention the customer wants a replacement. Send the picture of the faulty good with it so the supplier knows it's their fault. Make sure they send out a new item ASAP. Send the new tracking information to the customer and give a 10% coupon code for the hassle."
              }
            ]
          },
          {
            label: "They Do NOT Want a Replacement",
            steps: [
              {
                type: "step",
                title: "Offer 10% Refund",
                description: "We will first try to negotiate with the customer by offering partial refunds. The first offer is a partial 10% refund."
              },
              {
                type: "decision",
                title: "Did they accept 10%?",
                options: [
                  {
                    label: "Accepted 10%",
                    steps: [
                      {
                        type: "step",
                        title: "Process 10% Refund",
                        description: "Once again deeply apologize to the customer and hope that we can make it up to them in the future. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund. Initiate a 10% refund on Shopify. Contact the supplier and let them know their mistake; make sure we get a full refund from the supplier."
                      }
                    ]
                  },
                  {
                    label: "Refund Declined",
                    steps: [
                      {
                        type: "step",
                        title: "Offer 20% Refund",
                        description: "We will try a bigger partial refund. Offer a 20% refund and our deepest apologies."
                      },
                      {
                        type: "decision",
                        title: "Did they accept 20%?",
                        options: [
                          {
                            label: "20% Refund Accepted",
                            steps: [
                              {
                                type: "step",
                                title: "Process 20% Refund",
                                description: "Once again deeply apologize to the customer and hope that we can make it up to them in the future. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund. Initiate a 20% refund on Shopify. Contact the supplier and make sure we get a full refund from the supplier."
                              }
                            ]
                          },
                          {
                            label: "Refund Declined",
                            steps: [
                              {
                                type: "step",
                                title: "Offer 30% Refund",
                                description: "We will try a bigger partial refund. Offer a 30% refund and our deepest apologies."
                              },
                              {
                                type: "decision",
                                title: "Did they accept 30%?",
                                options: [
                                  {
                                    label: "30% Refunded Accepted",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Process 30% Refund",
                                        description: "Initiate a 30% refund on Shopify. Once again deeply apologize to the customer and let the customer know the refunds is processed. Contact the supplier and let them know their mistake; make sure we get a full refund from the supplier."
                                      }
                                    ]
                                  },
                                  {
                                    label: "Refund Declined — Request Return",
                                    steps: [
                                      {
                                        type: "step",
                                        title: "Send Return Form",
                                        description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                                      },
                                      {
                                        type: "step",
                                        title: "Wait for Return & Full Refund",
                                        description: "Inform the Supply Chain Manager once the tracking has been received. Once the order has arrived in China and supplier confirms receipt, you can fully refund the customer."
                                      }
                                    ]
                                  }
                                ]
                              }
                            ]
                          }
                        ]
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "credit-ordered-incorrect-size": {
    id: "credit-ordered-incorrect-size",
    title: "Ordered Incorrect Size (Credit Card & iDEAL)",
    category: "credit",
    tags: ["wrong size", "customer error", "credit card", "ideal"],
    steps: [
      {
        type: "step",
        title: "Ask for Picture & Offer 10% Refund",
        description: "Ask for a picture & Offer a 10% refund and our apologies."
      },
      {
        type: "decision",
        title: "Did they accept 10%?",
        options: [
          {
            label: "10% Refund Accepted",
            steps: [
              {
                type: "step",
                title: "Process 10% Refund",
                description: "Once again deeply apologize to the customer and hope that we can make it up to them in the future. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
              }
            ]
          },
          {
            label: "Refund Declined",
            steps: [
              {
                type: "step",
                title: "Offer 20% Refund",
                description: "We will try a bigger partial refund. Offer a 20% refund and still offer your apologies."
              },
              {
                type: "decision",
                title: "Did they accept 20%?",
                options: [
                  {
                    label: "Accepted 20%",
                    steps: [
                      {
                        type: "step",
                        title: "Process 20% Refund",
                        description: "Once again deeply apologize to the customer and hope that we can make it up to them in the future. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                      }
                    ]
                  },
                  {
                    label: "Declined Refund — Request Return",
                    steps: [
                      {
                        type: "step",
                        title: "Send Return Form",
                        description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel."
                      },
                      {
                        type: "step",
                        title: "Wait for Return & Full Refund",
                        description: "Inform the Supply Chain Manager once the tracking has been received. Once the order has arrived in China and supplier confirms receipt, you can fully refund the customer."
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "credit-unhappy": {
    id: "credit-unhappy",
    title: "Customer Unhappy (Credit Card & iDEAL)",
    category: "credit",
    tags: ["unhappy", "dissatisfied", "no fault", "credit card", "ideal"],
    steps: [
      {
        type: "step",
        title: "Offer 10% Refund",
        description: "When we have sent the right item, right size, and no defects, but customer is just unhappy or just does not like the item: Offer a 10% refund and tell them you are sad to hear that they are not happy with the product, ask what could be improved and ask for a picture."
      },
      {
        type: "decision",
        title: "Did they accept 10%?",
        options: [
          {
            label: "Accepted 10%",
            steps: [
              {
                type: "step",
                title: "Process 10% Refund",
                description: "Once again deeply apologize to the customer and hope that we can make it up to them in the future. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
              }
            ]
          },
          {
            label: "Refund Declined",
            steps: [
              {
                type: "step",
                title: "Offer 15% Refund",
                description: "We will try a bigger partial refund. Offer a 15% refund."
              },
              {
                type: "decision",
                title: "Did they accept 15%?",
                options: [
                  {
                    label: "Accepted 15%",
                    steps: [
                      {
                        type: "step",
                        title: "Process 15% Refund",
                        description: "Once again deeply apologize to the customer by using the template. Notify the customer the refund has been processed and it will take around 3-5 business days to see the refund."
                      }
                    ]
                  },
                  {
                    label: "Declined Refund — Request Return",
                    steps: [
                      {
                        type: "step",
                        title: "Send Return Form",
                        description: "The customer has to return the item before we will refund. Send the return form to the customer. The customer also has to send a track & trace code, together with a screenshot of their shipment, so we can track the parcel. Let them know that once we received the package we will process their refund."
                      },
                      {
                        type: "step",
                        title: "Wait for Return & Full Refund",
                        description: "Inform the Supply Chain Manager once the tracking has been received. Once the order has arrived in China and supplier confirms receipt, you can fully refund the customer."
                      }
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },

  "credit-received-incorrect-size": {
    id: "credit-received-incorrect-size",
    title: "Received Incorrect Size (Credit Card & iDEAL)",
    category: "credit",
    tags: ["wrong size", "supplier error", "credit card", "ideal"],
    steps: [
      {
        type: "step",
        title: "Request Photo Proof",
        description: "If the customer ordered a 10 inch pan but received 11 inch pan, this is the mistake from our supplier. First we want to check if this is really the case, by asking for photo proof."
      },
      {
        type: "decision",
        title: "Is it indeed the wrong size?",
        options: [
          {
            label: "It is Indeed Wrong Size",
            steps: [
              {
                type: "step",
                title: "Contact Supplier for Resend",
                description: "Contact the supplier, mention the customer needs a resend because of their mistake of sending the wrong size. Make sure they send out a new item ASAP. Deeply apologize to the customer. Also let them know we will send the new tracking link as soon as possible once it is available. Now wait for the supplier to send us the new tracking."
              },
              {
                type: "step",
                title: "Send New Tracking to Customer",
                description: "Send the new tracking information to the customer and offer our apologies also offer a 10% coupon code for the hassle."
              }
            ]
          },
          {
            label: "Correct Size",
            steps: [
              {
                type: "step",
                title: "Explain Correct Size & Offer Coupon",
                description: "Explain that this is the correct size which has been ordered. Offer a 20% coupon code for the inconvenience."
              }
            ]
          }
        ]
      }
    ]
  },

  // ========================================
  // GENERAL QUESTIONS
  // ========================================

  "general-order-confirmation": {
    id: "general-order-confirmation",
    title: "Order Confirmation Not Received",
    category: "general",
    tags: ["order confirmation", "email", "general"],
    steps: [
      {
        type: "step",
        title: "Check Email in Shopify",
        description: "Check if the email is matching with the email in Shopify."
      },
      {
        type: "decision",
        title: "Is the email matching?",
        options: [
          {
            label: "Email is Matching",
            steps: [
              {
                type: "step",
                title: "Resend Confirmation Email",
                description: "Resend the email in Shopify. Let the customer know we have resent the order confirmation."
              }
            ]
          },
          {
            label: "Email was Incorrect in Shopify",
            steps: [
              {
                type: "step",
                title: "Update Email & Resend",
                description: "Tell the customer the email given while ordering was incorrect. Modify the email and resend the order confirmation to the customer."
              }
            ]
          }
        ]
      }
    ]
  },

  "general-tracking": {
    id: "general-tracking",
    title: "Tracking Status Question",
    category: "general",
    tags: ["tracking", "shipping", "general"],
    steps: [
      {
        type: "step",
        title: "Check Tracking Status Yourself First",
        description: "Before responding to the customer, check the tracking status yourself first."
      },
      {
        type: "decision",
        title: "What is the tracking status?",
        options: [
          {
            label: "Still In Transit",
            steps: [
              {
                type: "step",
                title: "Inform Customer — Package On Its Way",
                description: "Contact the customer by email and tell them the package is on its way. Add the tracking link. Apologize if there is a delay."
              }
            ]
          },
          {
            label: "Delivered",
            steps: [
              {
                type: "step",
                title: "Refer to Did Not Receive Procedure",
                description: "If customer claims they didn't receive it even though tracking shows delivered, refer to the appropriate 'Did Not Receive Item' procedure for their payment method."
              }
            ]
          }
        ]
      }
    ]
  },

  "cancel-order": {
    id: "cancel-order",
    title: "Customer Wants to Cancel Order",
    category: "general",
    tags: ["cancellation", "cancel order", "general"],
    steps: [
      {
        type: "step",
        title: "Check When Order Was Placed",
        description: "Check if the customer ordered within 24 hours ago when sending the email."
      },
      {
        type: "decision",
        title: "Was the order placed within 24 hours?",
        options: [
          {
            label: "Within 24 Hours",
            steps: [
              {
                type: "step",
                title: "Wait & Ask Reason",
                description: "Wait for the next day and ask the reason for their cancellation."
              }
            ]
          },
          {
            label: "Longer Than 24 Hours Ago",
            steps: [
              {
                type: "step",
                title: "Inform Customer — Cannot Cancel",
                description: "The order cannot be cancelled. Let the customer know that the order is already processed."
              }
            ]
          }
        ]
      }
    ]
  },

  // PayPal Dispute articles would go here if needed
  // Following the same pattern with steps and decisions
};

// Category metadata
const CATEGORIES = {
  paypal: {
    id: "paypal",
    name: "PayPal",
    icon: "💳",
    description: "Procedures for PayPal payment method"
  },
  credit: {
    id: "credit",
    name: "Credit Card & iDEAL",
    icon: "💰",
    description: "Procedures for Credit Card and iDEAL payment methods"
  },
  general: {
    id: "general",
    name: "General Questions",
    icon: "❓",
    description: "Common customer questions and order management"
  }
};
