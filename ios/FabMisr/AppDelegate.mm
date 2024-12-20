#import "AppDelegate.h"
#import <React/RCTBridge.h>
#import <React/RCTBundleURLProvider.h>
#import <React/RCTRootView.h>
#import "SplashViewController.h"
#import <React/RCTLinkingManager.h>
 
@interface AppDelegate () <RCTBridgeDelegate>
 
@property (strong, nonatomic) UIWindow *window;
@property (strong, nonatomic) SplashViewController *splashViewController;

 
@end
 
@implementation AppDelegate


- (BOOL)application:(UIApplication *)app openURL:(NSURL *)url options:(NSDictionary<UIApplicationOpenURLOptionsKey,id> *)options {
  return [RCTLinkingManager application:app openURL:url options:options];
}

- (BOOL)application:(UIApplication *)application continueUserActivity:(NSUserActivity *)userActivity restorationHandler:(void (^)(NSArray<id<UIUserActivityRestoring>> * _Nullable))restorationHandler {
  return [RCTLinkingManager application:application continueUserActivity:userActivity restorationHandler:restorationHandler];
}
 
- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  // Initialize the window
  self.window = [[UIWindow alloc] initWithFrame:[UIScreen mainScreen].bounds];
  
  // Set up the splash screen
  self.splashViewController = [[SplashViewController alloc] init];
  self.window.rootViewController = self.splashViewController;
  [self.window makeKeyAndVisible];
  
  // Transition to the React Native app after a delay or when your splash screen is ready
  [self performSelector:@selector(showReactNativeApp) withObject:nil afterDelay:2.0]; // Adjust delay as needed
  
  return YES;
}
 
- (void)showReactNativeApp
{
  // Create the React Native root view
  RCTRootView *rootView = [[RCTRootView alloc] initWithBridge:[[RCTBridge alloc] initWithDelegate:self launchOptions:nil]
                                                    moduleName:@"FabMisr"
                                             initialProperties:nil];
  
  UIViewController *rootViewController = [UIViewController new];
  rootViewController.view = rootView;
  
  // Transition to the React Native root view
  self.window.rootViewController = rootViewController;
}
 
- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@".expo/.virtual-metro-entry"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}
 
@end
