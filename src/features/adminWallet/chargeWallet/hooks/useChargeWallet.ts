import { Form } from "antd";
import {
  IWalletChargeValues,
  IWalletInfo,
  IWalletInfoValues,
} from "../interface";
import { useEffect, useState } from "react";
import { getWalletInfo, walletCharge } from "../helper/controller";

export const useChargeWallet = () => {
  const [userStatus] = Form.useForm();
  const [chargeWallet] = Form.useForm();
  const [walletInfo, setWalletInfo] = useState<IWalletInfo | null>();
  const [walletInfoLoading, setWalletInfoLoading] = useState(false);
  const [walletChargeErrorsList, setWalletChargeErrorsList] = useState<
    string[]
  >([]);
  const [walletChargeLoading, setWalletChargeLoading] = useState(false);
  const [reload, setReload] = useState(false);
  const mount = Form.useWatch("moneyAmount", chargeWallet);
  const mobile = Form.useWatch("username", userStatus);

  useEffect(() => {
    reload &&
      getWalletInfo({
        setData: setWalletInfo,
        setLoading: setWalletInfoLoading,
        userName: mobile,
        walletType: 1,
      });
  }, [reload]);

  const submitWalletInfoHandler = (values: IWalletInfoValues) => {
    if (values.username.length > 0) {
      getWalletInfo({
        setData: setWalletInfo,
        setLoading: setWalletInfoLoading,
        userName: values?.username,
        walletType: 1,
      });
    }
  };

  const submitWalletChargeHandler = (values: IWalletChargeValues) => {
    walletCharge({
      setErrorsList: setWalletChargeErrorsList,
      setLoading: setWalletChargeLoading,
      setReload,
      amount: values?.moneyAmount,
      describtion: values?.transactionTitle,
      decrease: !values?.transaction,
      isForAgency: false,
      userId: walletInfo?.data?.result?.userId,
    });
  };

  return {
    userStatus,
    chargeWallet,
    mount,
    submitWalletInfoHandler,
    walletInfo,
    walletInfoLoading,
    submitWalletChargeHandler,
    walletChargeErrorsList,
    walletChargeLoading,
  };
};
