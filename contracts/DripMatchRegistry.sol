// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

/// @title DripMatchRegistry — on-chain creator subscription list per wallet
contract DripMatchRegistry {
    uint256 public constant MAX_SUBSCRIPTIONS = 50;

    mapping(address => string[]) private _subscriptions;

    event CreatorSubscribed(address indexed user, string creatorId);
    event CreatorUnsubscribed(address indexed user, string creatorId);

    error MaxSubscriptionsReached();

    /// @notice No-op: mappings exist by default (parity with Anchor initialize)
    function initializeRegistry() external pure {}

    function subscribeCreator(string calldata creatorId) external {
        string[] storage subs = _subscriptions[msg.sender];
        for (uint256 i = 0; i < subs.length; i++) {
            if (keccak256(bytes(subs[i])) == keccak256(bytes(creatorId))) {
                return;
            }
        }
        if (subs.length >= MAX_SUBSCRIPTIONS) {
            revert MaxSubscriptionsReached();
        }
        subs.push(creatorId);
        emit CreatorSubscribed(msg.sender, creatorId);
    }

    function unsubscribeCreator(string calldata creatorId) external {
        string[] storage subs = _subscriptions[msg.sender];
        for (uint256 i = 0; i < subs.length; i++) {
            if (keccak256(bytes(subs[i])) == keccak256(bytes(creatorId))) {
                subs[i] = subs[subs.length - 1];
                subs.pop();
                emit CreatorUnsubscribed(msg.sender, creatorId);
                return;
            }
        }
    }

    function getSubscriptions(address user) external view returns (string[] memory) {
        return _subscriptions[user];
    }
}
