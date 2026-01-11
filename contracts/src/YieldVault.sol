// SPDX-License-Identifier: MIT
pragma solidity 0.8.26;

import {ReentrancyGuard} from "@openzeppelin/contracts/utils/ReentrancyGuard.sol";
import {Ownable} from "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title YieldVault
 * @author Aissa & The Architect
 * @notice A secure staking vault for ETH deposits.
 * @dev Implements Checks-Effects-Interactions (CEI) pattern for security.
 */
contract YieldVault is ReentrancyGuard, Ownable {
    
    // --- State Variables ---
    mapping(address user => uint256 amount) private s_balances;
    uint256 private s_totalBalance;

    // --- Events ---
    event Deposited(address indexed user, uint256 amount);
    event Withdrawn(address indexed user, uint256 amount);

    // --- Errors (Gas Efficient) ---
    error YieldVault__ZeroAmount();
    error YieldVault__InsufficientBalance();
    error YieldVault__TransferFailed();

    constructor() Ownable(msg.sender) {}

    /**
     * @notice Allows users to deposit ETH into the protocol.
     * @dev Follows CEI pattern.
     */
    function deposit() external payable nonReentrant {
        if (msg.value == 0) {
            revert YieldVault__ZeroAmount();
        }

        // Effect
        s_balances[msg.sender] += msg.value;
        s_totalBalance += msg.value;

        emit Deposited(msg.sender, msg.value);
    }

    /**
     * @notice Withdraws ETH from the protocol.
     * @param _amount The amount of Wei to withdraw.
     */
    function withdraw(uint256 _amount) external nonReentrant {
        if (_amount == 0) {
            revert YieldVault__ZeroAmount();
        }
        if (s_balances[msg.sender] < _amount) {
            revert YieldVault__InsufficientBalance();
        }

        // 1. Checks (Above)
        
        // 2. Effects (Update State)
        s_balances[msg.sender] -= _amount;
        s_totalBalance -= _amount;

        // 3. Interactions (External Call)
        (bool success, ) = payable(msg.sender).call{value: _amount}("");
        if (!success) {
            revert YieldVault__TransferFailed();
        }

        emit Withdrawn(msg.sender, _amount);
    }

    /**
     * @notice Getter for user balance.
     */
    function getBalance(address _user) external view returns (uint256) {
        return s_balances[_user];
    }

    /**
     * @notice Getter for total vault balance.
     */
    function getTotalLiquidity() external view returns (uint256) {
        return s_totalBalance;
    }
}