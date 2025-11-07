import { createWalletClient, custom, formatEther, parseEther, defineChain, createPublicClient, } from "viem";
import "viem/window";
import { abi, contractAddress } from "./constants-ts";
const connectButton = document.getElementById("connectButton");
const fundButton = document.getElementById("fundButton");
const balanceButton = document.getElementById("balanceButton");
const withdrawButton = document.getElementById("withdrawButton");
const ethAmountInput = document.getElementById("ethAmount");
const addressToAmountFundedInput = document.getElementById("addressToAmountFunded");
const addressToAmountFundedButton = document.getElementById("addressToAmountFundedButton");
let walletClient;
let publicClient;
async function connect() {
    console.log("Connecting wallet...");
    if (typeof window.ethereum !== "undefined") {
        walletClient = createWalletClient({
            transport: custom(window.ethereum),
        });
        await walletClient.requestAddresses();
        console.log("Wallet connected");
        console.log(walletClient);
        connectButton.innerHTML = "Connected";
    }
    else {
        connectButton.innerHTML = "Please install MetaMask";
    }
}
export async function fund() {
    const ethAmount = ethAmountInput.value;
    console.log(`Funding with ${ethAmount}...`);
    if (typeof window.ethereum !== "undefined") {
        try {
            walletClient = createWalletClient({
                transport: custom(window.ethereum),
            });
            const addresses = await walletClient.requestAddresses();
            const account = addresses[0];
            const currentChain = await getCurrentChain(walletClient);
            console.log("Processing transaction...");
            publicClient = createPublicClient({
                transport: custom(window.ethereum),
            });
            const { request } = await publicClient.simulateContract({
                address: contractAddress,
                abi,
                functionName: "fund",
                account: account,
                chain: currentChain,
                value: parseEther(ethAmount),
            });
            const hash = await walletClient.writeContract(request);
            console.log("Transaction processed: ", hash);
        }
        catch (error) {
            console.error(error);
        }
    }
    else {
        fundButton.innerHTML = "Please install MetaMask";
    }
}
export async function getBalance() {
    if (typeof window.ethereum !== "undefined") {
        try {
            publicClient = createPublicClient({
                transport: custom(window.ethereum),
            });
            const balance = await publicClient.getBalance({
                address: contractAddress,
            });
            console.log(formatEther(balance));
        }
        catch (error) {
            console.error(error);
        }
    }
    else {
        balanceButton.innerHTML = "Please install MetaMask";
    }
}
export async function withdraw() {
    console.log("Withdrawing...");
    if (typeof window.ethereum !== "undefined") {
        try {
            walletClient = createWalletClient({
                transport: custom(window.ethereum),
            });
            publicClient = createPublicClient({
                transport: custom(window.ethereum),
            });
            const addresses = await walletClient.requestAddresses();
            const account = addresses[0];
            const currentChain = await getCurrentChain(walletClient);
            console.log("Processing transaction...");
            const { request } = await publicClient.simulateContract({
                account,
                address: contractAddress,
                abi,
                functionName: "withdraw",
                chain: currentChain,
            });
            const hash = await walletClient.writeContract(request);
            console.log("Transaction processed: ", hash);
        }
        catch (error) {
            console.error(error);
        }
    }
    else {
        withdrawButton.innerHTML = "Please install MetaMask";
    }
}
async function getCurrentChain(client) {
    const chainId = await client.getChainId();
    const currentChain = defineChain({
        id: chainId,
        name: "Custom Chain",
        nativeCurrency: {
            name: "Ether",
            symbol: "ETH",
            decimals: 18,
        },
        rpcUrls: {
            default: {
                http: ["http://localhost:8545"],
            },
        },
    });
    return currentChain;
}
async function getAddressToAmountFunded() {
    const address = addressToAmountFundedInput.value;
    console.log(`Getting amount funded for address: ${address}...`);
    if (typeof window.ethereum !== "undefined") {
        try {
            publicClient = createPublicClient({
                transport: custom(window.ethereum),
            });
            const amountFunded = await publicClient.readContract({
                address: contractAddress,
                abi,
                functionName: "getAddressToAmountFunded",
                args: [address],
            });
            console.log(`Amount funded by ${address}: ${formatEther(amountFunded)}`);
        }
        catch (error) {
            console.error(error);
        }
    }
    else {
        addressToAmountFundedButton.innerHTML = "Please install MetaMask";
    }
}
addressToAmountFundedButton.onclick = getAddressToAmountFunded;
// Attach event listeners
connectButton.onclick = connect;
fundButton.onclick = fund;
balanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;
