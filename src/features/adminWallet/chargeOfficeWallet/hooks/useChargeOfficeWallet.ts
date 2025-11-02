import { Form } from "antd";
import { IWalletInfoValues } from "../../chargeWallet/interface";
import {
  getWalletInfo,
  walletCharge,
} from "../../chargeWallet/helper/controller";
import { useState } from "react";
import { IAgencyWalletInfo, IWalletAgencyChargeValues } from "../interface";

export const useChargeOfficeWallet = () => {
  const [agencyStatus] = Form.useForm();
  const [chargeOfficeWallet] = Form.useForm();
  const [walletInfo, setWalletInfo] = useState<IAgencyWalletInfo | null>();
  const [walletInfoLoading, setWalletInfoLoading] = useState(false);
  const [walletChargeErrorsList, setWalletChargeErrorsList] = useState<
    string[]
  >([]);
  const [walletChargeLoading, setWalletChargeLoading] = useState(false);
  const [reload, setReload] = useState(false);
  const mount = Form.useWatch("moneyAmount", chargeOfficeWallet);

  const submitWalletInfoHandler = (values: IWalletInfoValues) => {
    if (values.username.length > 0) {
      getWalletInfo({
        setData: setWalletInfo,
        setLoading: setWalletInfoLoading,
        userName: values?.username,
        walletType: 2,
      });
    }
  };

  const submitWalletChargeHandler = (values: IWalletAgencyChargeValues) => {
    walletCharge({
      setErrorsList: setWalletChargeErrorsList,
      setLoading: setWalletChargeLoading,
      setReload: setReload,
      amount: values?.moneyAmount,
      describtion: values?.transactionTitle,
      decrease: !values?.transaction,
      isForAgency: true,
      userId: walletInfo?.data?.result?.userId,
      isGift: values?.isGift,
    });
  };

  return {
    agencyStatus,
    chargeOfficeWallet,
    walletInfo,
    walletInfoLoading,
    submitWalletInfoHandler,
    walletChargeErrorsList,
    walletChargeLoading,
    submitWalletChargeHandler,
  };
};
